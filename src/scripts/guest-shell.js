// A tiny fake shell for the site's easter egg, shared by the home page's
// background terminal and /lab. Everything runs in the browser; nothing here
// talks to a server.
//
// The challenge: ./login reads a name with gets() into a 16-byte buffer that
// sits right before `int is_admin`. Overwrite is_admin with 0x6b636168 and
// the flag prints. Bytes on the stack, lowest address first:
//   [0..15] name  [16..19] is_admin  [20..23] padding  [24..31] canary
// The canary's lowest byte is always 0x00 (as on real glibc), so the NUL that
// gets() appends is harmless; anything that changes the canary aborts.
// (Answer: 16 filler bytes + "hack". The flag is XOR-encrypted with those
// 4 bytes so it never appears in plain text in the shipped JS.)

const ENC = [43, 56, 47, 16, 4, 80, 23, 31, 4, 82, 60, 88, 6, 5, 82, 95, 6, 62, 83, 29, 91, 19, 5, 7, 88, 22, 30];
const TARGET = 0x6b636168;

const SOURCE = `// gcc -fstack-protector -no-pie -o login login.c
#include <stdio.h>

struct user {
    char name[16];
    int  is_admin;
};

int main(void) {
    struct user u = { .is_admin = 0 };
    printf("name: ");
    gets(u.name);

    if (u.is_admin == 0x6b636168)
        print_flag();
    else
        printf("hello, %s\\n", u.name);
}`;

const FILES = {
  'login.c': SOURCE,
  'notes.txt': 'TODO: replace gets() in login.c before the demo.\nTODO: disable the guest account.',
  'train.py': null, // exists, but guest can't read it
};

// "\xNN" in the input is a raw byte; everything else is its char code.
function toBytes(s) {
  const out = [];
  for (let i = 0; i < s.length; i++) {
    const m = /^\\x([0-9a-fA-F]{2})/.exec(s.slice(i));
    if (m) { out.push(parseInt(m[1], 16)); i += 3; } else out.push(s.charCodeAt(i) & 0xff);
  }
  return out;
}

function runLogin(input) {
  const canary = [0x00, 0x9c, 0x3e, 0x71, 0xd4, 0x08, 0xa5, 0x62];
  const mem = new Array(32).fill(0);
  canary.forEach((b, i) => (mem[24 + i] = b));
  const bytes = [...toBytes(input), 0x00]; // gets() appends a NUL, no bounds check
  if (bytes.length > 32) return ['*** stack smashing detected ***: terminated', 'Aborted (core dumped)'];
  bytes.forEach((b, i) => (mem[i] = b));
  if (canary.some((b, i) => mem[24 + i] !== b)) return ['*** stack smashing detected ***: terminated', 'Aborted (core dumped)'];
  const admin = (mem[16] | (mem[17] << 8) | (mem[18] << 16) | (mem[19] << 24)) >>> 0;
  if (admin === TARGET) {
    const key = mem.slice(16, 20);
    return [ENC.map((b, i) => String.fromCharCode(b ^ key[i % 4])).join('')];
  }
  const name = String.fromCharCode(...mem.slice(0, mem.indexOf(0) === -1 ? 16 : mem.indexOf(0)));
  return [`hello, ${name}`];
}

/**
 * createShell({ print, clear, onFlag, onExit }) -> { prompt(), handle(line) }
 *   print(text, kind)  kind: 'out' | 'err' | 'flag'
 */
export function createShell({ print, clear, onFlag = () => {}, onExit = null }) {
  let mode = 'shell'; // or 'login' while ./login waits for a name
  const PROMPT = 'guest@SNSec-Lab:~$ ';
  const out = (t, kind = 'out') => String(t).split('\n').forEach((l) => print(l, kind));

  const commands = {
    ls: (args) => out(args.includes('-l') || args.includes('-la')
      ? '-rwxr-xr-x 1 chaeyoung lab 16784 login\n-rw-r--r-- 1 chaeyoung lab   312 login.c\n-rw-r--r-- 1 chaeyoung lab    92 notes.txt\n-rw------- 1 chaeyoung lab  4120 train.py'
      : 'login  login.c  notes.txt  train.py'),
    cat: (args) => {
      if (!args.length) return;
      for (const f of args) {
        if (!(f in FILES)) out(`cat: ${f}: No such file or directory`, 'err');
        else if (FILES[f] === null) out(`cat: ${f}: Permission denied`, 'err');
        else out(FILES[f]);
      }
    },
    file: (args) => args.forEach((f) => out(
      f === 'login' ? 'login: ELF 64-bit LSB executable, x86-64, dynamically linked, not stripped'
        : f in FILES ? `${f}: ASCII text` : `${f}: cannot open \`${f}' (No such file or directory)`)),
    checksec: (args) => {
      const f = (args.find((a) => !a.startsWith('-')) || args.join('').replace('--file=', '')).replace('--file=', '');
      if (f !== 'login') return out(`checksec: ${f || '(none)'}: no such file`, 'err');
      out('RELRO:    Partial RELRO\nStack:    Canary found\nNX:       NX enabled\nPIE:      No PIE (0x400000)');
    },
    whoami: () => out('guest'),
    id: () => out('uid=1001(guest) gid=1001(guest) groups=1001(guest)'),
    pwd: () => out('/home/chaeyoung/lab'),
    uname: () => out('Linux SNSec-Lab 6.8.0-49-generic x86_64 GNU/Linux'),
    sudo: () => { out('[sudo] password for guest:'); out('guest is not in the sudoers file. This incident will be reported.', 'err'); },
    gdb: () => out('bash: gdb: command not found', 'err'),
    rm: () => out('rm: cannot remove: Read-only file system', 'err'),
    echo: (args) => out(args.join(' ')),
    tmux: () => out('sessions should be nested with care, unset $TMUX to force', 'err'),
    clear: () => clear(),
    exit: () => (onExit ? onExit() : out('logout')),
  };

  return {
    prompt: () => (mode === 'login' ? 'name: ' : PROMPT),
    handle(line) {
      if (mode === 'login') {
        mode = 'shell';
        const res = runLogin(line);
        const won = res.length === 1 && res[0].startsWith('CYL{');
        res.forEach((r) => out(r, won ? 'flag' : r.startsWith('***') || r.startsWith('Aborted') ? 'err' : 'out'));
        if (won) onFlag(res[0]);
        return;
      }
      const cmd = line.trim();
      if (!cmd) return;
      const [bin, ...args] = cmd.split(/\s+/);
      if (bin === './login' || bin === '/home/chaeyoung/lab/login') { mode = 'login'; return; }
      const fn = commands[bin];
      if (fn) fn(args);
      else out(`bash: ${bin}: command not found`, 'err');
    },
  };
}
