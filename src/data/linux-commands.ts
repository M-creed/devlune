export interface LinuxCommand {
  name: string;
  category: 'files' | 'search' | 'text' | 'process' | 'network' | 'permissions' | 'system';
  summary: string;
  syntax: string;
  options: { flag: string; description: string }[];
  examples: { command: string; description: string }[];
  warning?: string;
}

export const linuxCommands: LinuxCommand[] = [
  {
    name: 'ls',
    category: 'files',
    summary: 'List directory contents.',
    syntax: 'ls [options] [path]',
    options: [
      { flag: '-l', description: 'Long format: permissions, owner, size and date.' },
      { flag: '-a', description: 'Include hidden files that start with a dot.' },
      { flag: '-h', description: 'Human-readable sizes with -l.' },
      { flag: '-t', description: 'Sort by modification time, newest first.' },
    ],
    examples: [
      {
        command: 'ls -lah',
        description: 'Everything in the current directory, long format, readable sizes.',
      },
      { command: 'ls -lt /var/log', description: 'Logs sorted by modification time.' },
    ],
  },
  {
    name: 'cd',
    category: 'files',
    summary: 'Change the current directory.',
    syntax: 'cd [path]',
    options: [
      { flag: 'cd -', description: 'Return to the previous directory.' },
      { flag: 'cd ~', description: 'Go to your home directory.' },
    ],
    examples: [
      { command: 'cd /var/www', description: 'Move into an absolute path.' },
      { command: 'cd ..', description: 'Move up one directory.' },
    ],
  },
  {
    name: 'pwd',
    category: 'files',
    summary: 'Print the full path of the current directory.',
    syntax: 'pwd',
    options: [{ flag: '-P', description: 'Show the physical path, resolving symbolic links.' }],
    examples: [{ command: 'pwd', description: 'Show where you are.' }],
  },
  {
    name: 'cp',
    category: 'files',
    summary: 'Copy files or directories.',
    syntax: 'cp [options] source destination',
    options: [
      { flag: '-r', description: 'Copy directories recursively.' },
      {
        flag: '-a',
        description: 'Archive mode: recursive and preserves permissions and timestamps.',
      },
      { flag: '-n', description: 'Never overwrite an existing destination file.' },
      { flag: '-v', description: 'Print each file as it is copied.' },
    ],
    examples: [
      { command: 'cp config.yml config.yml.bak', description: 'Back up a file before editing it.' },
      {
        command: 'cp -a /etc/nginx /root/nginx-backup',
        description: 'Copy a whole directory with attributes.',
      },
    ],
  },
  {
    name: 'mv',
    category: 'files',
    summary: 'Move or rename files and directories.',
    syntax: 'mv [options] source destination',
    options: [
      { flag: '-n', description: 'Do not overwrite an existing file.' },
      { flag: '-v', description: 'Print each move.' },
      { flag: '-i', description: 'Ask before overwriting.' },
    ],
    examples: [{ command: 'mv app.log app.log.1', description: 'Rename a log file for rotation.' }],
  },
  {
    name: 'rm',
    category: 'files',
    summary: 'Remove files and directories.',
    syntax: 'rm [options] path',
    options: [
      { flag: '-r', description: 'Remove directories and their contents recursively.' },
      { flag: '-f', description: 'Ignore missing files and never prompt.' },
      { flag: '-i', description: 'Prompt before every removal.' },
    ],
    examples: [
      {
        command: 'rm -i old-file.txt',
        description: 'Remove one file, with a confirmation prompt.',
      },
      {
        command: 'rm -rf ./build',
        description: 'Remove a build directory and everything inside it.',
      },
    ],
    warning:
      'There is no recycle bin. rm -rf on the wrong path deletes data immediately and cannot be undone.',
  },
  {
    name: 'mkdir',
    category: 'files',
    summary: 'Create directories.',
    syntax: 'mkdir [options] path',
    options: [
      {
        flag: '-p',
        description: 'Create parent directories as needed, and do not fail if they exist.',
      },
      { flag: '-v', description: 'Print each directory created.' },
    ],
    examples: [
      {
        command: 'mkdir -p /var/www/site/public',
        description: 'Create a nested directory tree in one go.',
      },
    ],
  },
  {
    name: 'find',
    category: 'search',
    summary: 'Search for files and directories by name, type, size or time.',
    syntax: 'find [path] [conditions] [action]',
    options: [
      { flag: '-name', description: 'Match a filename pattern.' },
      { flag: '-type f|d', description: 'Limit to files or directories.' },
      { flag: '-mtime', description: 'Match by modification time in days.' },
      { flag: '-size', description: 'Match by size, for example +100M.' },
      { flag: '-exec', description: 'Run a command on each result.' },
    ],
    examples: [
      {
        command: 'find . -name "*.log" -mtime +7',
        description: 'Log files older than seven days.',
      },
      { command: 'find /var/www -type f -size +100M', description: 'Files larger than 100 MB.' },
      { command: 'find . -name "*.tmp" -delete', description: 'Delete matching temporary files.' },
    ],
    warning:
      'Always run a find command with -print before adding -delete or -exec rm, to confirm what it matches.',
  },
  {
    name: 'grep',
    category: 'search',
    summary: 'Search text for lines that match a pattern.',
    syntax: 'grep [options] pattern [files]',
    options: [
      { flag: '-r', description: 'Search directories recursively.' },
      { flag: '-i', description: 'Ignore case.' },
      { flag: '-n', description: 'Show line numbers.' },
      { flag: '-v', description: 'Show lines that do not match.' },
      { flag: '-E', description: 'Use extended regular expressions.' },
    ],
    examples: [
      {
        command: 'grep -rn "TODO" src/',
        description: 'Find every TODO in a source tree, with line numbers.',
      },
      {
        command: 'grep -i error /var/log/syslog',
        description: 'Case-insensitive search of a log file.',
      },
    ],
  },
  {
    name: 'rg',
    category: 'search',
    summary: 'ripgrep: a much faster recursive search tool, aware of .gitignore.',
    syntax: 'rg [options] pattern [path]',
    options: [
      { flag: '-i', description: 'Ignore case.' },
      { flag: '-l', description: 'List only the files that contain a match.' },
      { flag: '-t', description: 'Limit to a file type, such as -t js.' },
      { flag: '--hidden', description: 'Include hidden files.' },
    ],
    examples: [
      { command: 'rg "useEffect" src/', description: 'Search a source tree quickly.' },
      {
        command: 'rg -l "TODO" --hidden',
        description: 'Files that contain TODO, including hidden ones.',
      },
    ],
  },
  {
    name: 'cat',
    category: 'text',
    summary: 'Print the contents of a file.',
    syntax: 'cat [options] [file]',
    options: [
      { flag: '-n', description: 'Number the output lines.' },
      { flag: '-A', description: 'Show non-printing characters and line endings.' },
    ],
    examples: [
      { command: 'cat /etc/os-release', description: 'Show the distribution release information.' },
      { command: 'cat -n script.sh', description: 'Print a script with line numbers.' },
    ],
  },
  {
    name: 'less',
    category: 'text',
    summary: 'Read a file one screen at a time.',
    syntax: 'less [file]',
    options: [
      { flag: '+F', description: 'Follow the file as it grows, like tail -f.' },
      { flag: '-S', description: 'Do not wrap long lines.' },
    ],
    examples: [
      {
        command: 'less /var/log/nginx/access.log',
        description: 'Browse a large log without loading it all at once.',
      },
    ],
  },
  {
    name: 'head',
    category: 'text',
    summary: 'Print the first lines of a file.',
    syntax: 'head [options] [file]',
    options: [{ flag: '-n', description: 'Number of lines to print, default 10.' }],
    examples: [{ command: 'head -n 50 app.log', description: 'Print the first 50 lines.' }],
  },
  {
    name: 'tail',
    category: 'text',
    summary: 'Print the last lines of a file, or follow it live.',
    syntax: 'tail [options] [file]',
    options: [
      { flag: '-n', description: 'Number of lines to print.' },
      { flag: '-f', description: 'Keep the file open and print new lines as they arrive.' },
    ],
    examples: [
      {
        command: 'tail -f /var/log/nginx/error.log',
        description: 'Watch an error log in real time.',
      },
      { command: 'tail -n 100 app.log', description: 'Show the last 100 lines.' },
    ],
  },
  {
    name: 'sed',
    category: 'text',
    summary: 'Stream editor for search and replace in text.',
    syntax: 'sed [options] expression [file]',
    options: [
      { flag: '-i', description: 'Edit the file in place.' },
      { flag: '-E', description: 'Use extended regular expressions.' },
      { flag: '-n', description: 'Suppress automatic printing.' },
    ],
    examples: [
      { command: 'sed -n "1,20p" file.txt', description: 'Print lines 1 to 20.' },
      {
        command: "sed -i 's/localhost/127.0.0.1/g' config.yml",
        description: 'Replace text in a file in place.',
      },
    ],
    warning:
      'sed -i rewrites the file with no backup. Add a suffix such as -i.bak so the original is kept.',
  },
  {
    name: 'awk',
    category: 'text',
    summary: 'Pattern-based text processing, ideal for columns.',
    syntax: 'awk [options] "pattern { action }" [file]',
    options: [
      { flag: '-F', description: 'Field separator.' },
      { flag: '{print $n}', description: 'Print the nth column.' },
    ],
    examples: [
      {
        command: "awk '{print $1}' access.log",
        description: 'Print the first column of every line.',
      },
      {
        command: "awk -F: '$3 >= 1000 {print $1}' /etc/passwd",
        description: 'List regular users by uid.',
      },
    ],
  },
  {
    name: 'chmod',
    category: 'permissions',
    summary: 'Change file permissions.',
    syntax: 'chmod [options] mode path',
    options: [
      { flag: '-R', description: 'Apply recursively.' },
      { flag: '-v', description: 'Print each change.' },
    ],
    examples: [
      { command: 'chmod 644 index.html', description: 'Owner writes, everyone reads.' },
      { command: 'chmod +x deploy.sh', description: 'Make a script executable.' },
      {
        command: 'chmod -R 755 /var/www/site',
        description: 'Apply directory permissions recursively.',
      },
    ],
    warning: 'Avoid chmod 777. It lets any user on the system modify the file.',
  },
  {
    name: 'chown',
    category: 'permissions',
    summary: 'Change the owner and group of a file.',
    syntax: 'chown [options] user:group path',
    options: [
      { flag: '-R', description: 'Apply recursively.' },
      { flag: '--from', description: 'Only change files that currently match a given owner.' },
    ],
    examples: [
      {
        command: 'chown www-data:www-data /var/www/site',
        description: 'Give the web server ownership.',
      },
      { command: 'chown -R deploy:deploy /srv/app', description: 'Recursive ownership change.' },
    ],
  },
  {
    name: 'ps',
    category: 'process',
    summary: 'List running processes.',
    syntax: 'ps [options]',
    options: [
      { flag: 'aux', description: 'Every process from every user, with details.' },
      { flag: '-ef', description: 'Full listing in standard format.' },
      { flag: '-p', description: 'Select by process id.' },
    ],
    examples: [
      { command: 'ps aux | grep node', description: 'Find running Node processes.' },
      {
        command: 'ps -p 1234 -o pid,etime,cmd',
        description: 'Inspect one process and how long it has run.',
      },
    ],
  },
  {
    name: 'top',
    category: 'process',
    summary: 'Show live CPU and memory usage per process.',
    syntax: 'top [options]',
    options: [
      { flag: '-b', description: 'Batch mode, suitable for scripts.' },
      { flag: '-o %MEM', description: 'Sort by memory usage.' },
    ],
    examples: [{ command: 'top -o %CPU', description: 'Sort processes by CPU use.' }],
  },
  {
    name: 'kill',
    category: 'process',
    summary: 'Send a signal to a process.',
    syntax: 'kill [-signal] pid',
    options: [
      { flag: '-15', description: 'SIGTERM: ask the process to stop cleanly, the default.' },
      { flag: '-9', description: 'SIGKILL: force it to stop immediately.' },
    ],
    examples: [
      { command: 'kill 1234', description: 'Ask process 1234 to stop.' },
      { command: 'kill -9 1234', description: 'Force process 1234 to stop.' },
    ],
    warning: 'kill -9 gives the process no chance to flush data or clean up. Try SIGTERM first.',
  },
  {
    name: 'systemctl',
    category: 'system',
    summary: 'Control systemd services and the system state.',
    syntax: 'systemctl [command] [unit]',
    options: [
      { flag: 'status', description: 'Show the current state of a unit.' },
      { flag: 'start / stop / restart', description: 'Change the running state.' },
      { flag: 'enable / disable', description: 'Control whether a unit starts at boot.' },
    ],
    examples: [
      { command: 'systemctl status nginx', description: 'Check whether Nginx is running.' },
      {
        command: 'sudo systemctl restart nginx',
        description: 'Restart Nginx after a config change.',
      },
    ],
  },
  {
    name: 'journalctl',
    category: 'system',
    summary: 'Read the systemd journal.',
    syntax: 'journalctl [options]',
    options: [
      { flag: '-u', description: 'Limit to one unit.' },
      { flag: '-f', description: 'Follow new entries.' },
      { flag: '--since', description: 'Start from a time, such as "1 hour ago".' },
    ],
    examples: [
      { command: 'journalctl -u nginx -n 100', description: 'The last 100 Nginx log lines.' },
      {
        command: 'journalctl --since "10 minutes ago" -p err',
        description: 'Errors from the last ten minutes.',
      },
    ],
  },
  {
    name: 'df',
    category: 'system',
    summary: 'Show free disk space per filesystem.',
    syntax: 'df [options]',
    options: [
      { flag: '-h', description: 'Human-readable sizes.' },
      { flag: '-i', description: 'Show inode usage instead of space.' },
    ],
    examples: [{ command: 'df -h', description: 'Check whether a disk is full.' }],
  },
  {
    name: 'du',
    category: 'system',
    summary: 'Show how much space directories use.',
    syntax: 'du [options] [path]',
    options: [
      { flag: '-h', description: 'Human-readable sizes.' },
      { flag: '-s', description: 'Summary only for each argument.' },
      { flag: '--max-depth', description: 'Limit how deep the report goes.' },
    ],
    examples: [
      { command: 'du -sh * | sort -h', description: 'Find what is taking space in a directory.' },
    ],
  },
  {
    name: 'free',
    category: 'system',
    summary: 'Show memory usage.',
    syntax: 'free [options]',
    options: [
      { flag: '-h', description: 'Human-readable units.' },
      { flag: '-m', description: 'Show values in megabytes.' },
    ],
    examples: [{ command: 'free -h', description: 'Check available memory.' }],
  },
  {
    name: 'curl',
    category: 'network',
    summary: 'Transfer data over HTTP, HTTPS and other protocols.',
    syntax: 'curl [options] url',
    options: [
      { flag: '-I', description: 'Fetch headers only.' },
      { flag: '-X', description: 'Set the HTTP method.' },
      { flag: '-H', description: 'Add a request header.' },
      { flag: '-d', description: 'Send a request body.' },
      { flag: '-sS', description: 'Quiet, but still show errors.' },
    ],
    examples: [
      { command: 'curl -I https://example.com', description: 'Inspect response headers.' },
      {
        command:
          "curl -X POST -H 'Content-Type: application/json' -d '{\"a\":1}' https://api.example.com",
        description: 'Send a JSON POST request.',
      },
    ],
  },
  {
    name: 'ss',
    category: 'network',
    summary: 'Show listening sockets and connections.',
    syntax: 'ss [options]',
    options: [
      { flag: '-tlnp', description: 'TCP listeners, numeric, with the process name.' },
      { flag: '-u', description: 'UDP sockets.' },
    ],
    examples: [
      { command: 'sudo ss -tlnp', description: 'See which process is listening on which port.' },
    ],
  },
  {
    name: 'dig',
    category: 'network',
    summary: 'Query DNS records.',
    syntax: 'dig [type] [name] [@server]',
    options: [
      { flag: '+short', description: 'Print only the answer values.' },
      { flag: '+trace', description: 'Follow the delegation chain from the root.' },
    ],
    examples: [
      {
        command: 'dig +short example.com A',
        description: 'Resolve a domain to its IPv4 addresses.',
      },
      { command: 'dig MX example.com', description: 'Show the mail servers for a domain.' },
    ],
  },
  {
    name: 'tar',
    category: 'files',
    summary: 'Create and extract archive files.',
    syntax: 'tar [options] archive files',
    options: [
      { flag: '-c', description: 'Create an archive.' },
      { flag: '-x', description: 'Extract an archive.' },
      { flag: '-z', description: 'Compress with gzip.' },
      { flag: '-f', description: 'Archive filename, always followed by the name.' },
      { flag: '-t', description: 'List the contents without extracting.' },
    ],
    examples: [
      { command: 'tar -czf site.tar.gz public/', description: 'Archive and compress a directory.' },
      { command: 'tar -xzf site.tar.gz', description: 'Extract an archive in place.' },
    ],
    warning:
      'Extract archives from untrusted sources into an empty directory first; a tarball can contain absolute paths.',
  },
  {
    name: 'zip',
    category: 'files',
    summary: 'Create or update zip archives.',
    syntax: 'zip [options] archive.zip files',
    options: [
      { flag: '-r', description: 'Include directories recursively.' },
      { flag: '-e', description: 'Encrypt with a password.' },
    ],
    examples: [
      { command: 'zip -r project.zip src package.json', description: 'Zip a project for sharing.' },
    ],
  },
  {
    name: 'ssh',
    category: 'network',
    summary: 'Open a shell on a remote machine.',
    syntax: 'ssh [options] user@host',
    options: [
      { flag: '-p', description: 'Port, default 22.' },
      { flag: '-i', description: 'Identity file, the private key to use.' },
      { flag: '-L', description: 'Local port forwarding.' },
    ],
    examples: [
      { command: 'ssh deploy@203.0.113.10', description: 'Log in to a server.' },
      {
        command: 'ssh -i ~/.ssh/deploy_key -p 2222 deploy@host',
        description: 'Use a specific key and port.',
      },
    ],
  },
  {
    name: 'scp',
    category: 'network',
    summary: 'Copy files over SSH.',
    syntax: 'scp [options] source destination',
    options: [
      { flag: '-r', description: 'Copy directories recursively.' },
      { flag: '-P', description: 'Port, note the capital letter.' },
    ],
    examples: [
      {
        command: 'scp -r ./dist deploy@host:/var/www/site',
        description: 'Upload a build directory.',
      },
    ],
  },
  {
    name: 'rsync',
    category: 'network',
    summary: 'Copy files efficiently, transferring only the differences.',
    syntax: 'rsync [options] source destination',
    options: [
      { flag: '-a', description: 'Archive mode: preserve permissions and times, recurse.' },
      { flag: '-v', description: 'Verbose output.' },
      {
        flag: '--delete',
        description: 'Remove files at the destination that no longer exist at the source.',
      },
      { flag: '-n', description: 'Dry run: show what would happen.' },
    ],
    examples: [
      {
        command: 'rsync -avn ./dist/ deploy@host:/var/www/site/',
        description: 'Dry run a deployment first.',
      },
      {
        command: 'rsync -av --delete ./dist/ deploy@host:/var/www/site/',
        description: 'Sync a build directory and remove stale files.',
      },
    ],
    warning:
      'A trailing slash on the source changes the meaning: ./dist/ copies the contents, ./dist copies the directory.',
  },
  {
    name: 'crontab',
    category: 'system',
    summary: 'Edit the schedule of recurring jobs for your user.',
    syntax: 'crontab [options]',
    options: [
      { flag: '-l', description: 'List the current crontab.' },
      { flag: '-e', description: 'Edit it in your default editor.' },
      { flag: '-r', description: 'Remove the whole crontab.' },
    ],
    examples: [
      { command: 'crontab -l', description: 'See the current schedule.' },
      { command: 'crontab -e', description: 'Add or change a job.' },
    ],
    warning: 'crontab -r deletes every scheduled job for the user with no confirmation.',
  },
  {
    name: 'env',
    category: 'system',
    summary: 'Show environment variables, or run a command with modified ones.',
    syntax: 'env [options] [name=value] [command]',
    options: [{ flag: '-i', description: 'Start with an empty environment.' }],
    examples: [
      { command: 'env | sort', description: 'List environment variables in order.' },
      {
        command: 'env NODE_ENV=production node server.js',
        description: 'Run a command with one variable set.',
      },
    ],
  },
  {
    name: 'history',
    category: 'system',
    summary: 'Show previously run shell commands.',
    syntax: 'history [n]',
    options: [{ flag: '!!', description: 'Re-run the previous command.' }],
    examples: [
      { command: 'history 20', description: 'Show the last 20 commands.' },
      { command: 'history | grep ssh', description: 'Find earlier SSH commands.' },
    ],
  },
  {
    name: 'which',
    category: 'system',
    summary: 'Show the path of the executable that would run.',
    syntax: 'which [command]',
    options: [{ flag: '-a', description: 'List every match on PATH.' }],
    examples: [{ command: 'which node', description: 'Find which Node binary is first on PATH.' }],
  },
  {
    name: 'ln',
    category: 'files',
    summary: 'Create hard or symbolic links.',
    syntax: 'ln [options] target linkname',
    options: [
      { flag: '-s', description: 'Create a symbolic link.' },
      { flag: '-f', description: 'Replace an existing link.' },
    ],
    examples: [
      {
        command: 'ln -s /srv/app/current/public /var/www/site',
        description: 'Point a web root at a release directory.',
      },
    ],
  },
  {
    name: 'nano',
    category: 'text',
    summary: 'A simple terminal text editor.',
    syntax: 'nano [file]',
    options: [
      { flag: 'Ctrl+O', description: 'Save the file.' },
      { flag: 'Ctrl+X', description: 'Exit, prompting to save.' },
    ],
    examples: [
      { command: 'sudo nano /etc/nginx/nginx.conf', description: 'Edit a config file as root.' },
    ],
  },
  {
    name: 'vim',
    category: 'text',
    summary: 'A modal text editor available on nearly every server.',
    syntax: 'vim [file]',
    options: [
      { flag: 'i', description: 'Enter insert mode.' },
      { flag: 'Esc :wq', description: 'Save and quit.' },
      { flag: 'Esc :q!', description: 'Quit without saving.' },
    ],
    examples: [{ command: 'vim /etc/hosts', description: 'Edit the hosts file.' }],
  },
  {
    name: 'uptime',
    category: 'system',
    summary: 'Show how long the system has been running and its load average.',
    syntax: 'uptime',
    options: [],
    examples: [{ command: 'uptime', description: 'Check load averages over 1, 5 and 15 minutes.' }],
  },
];
