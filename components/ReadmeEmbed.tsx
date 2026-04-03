import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { Components } from 'react-markdown';

const readme = `# DuckDuckCoin (DUCK) — Run a Node (Ubuntu 24.04)

This guide gets you from zero to running a DuckDuckCoin full node.

## Quick facts

- P2P port: \`22555/tcp\`
- RPC port: \`22554/tcp\` (keep local only)
- Genesis hash: \`6031650e6a6e1ec11e6d7871ccf93d06375469cf08f565d9fc5a0079e4ad92e3\`
- Bootstrap (recommended): \`seed1.duckduckcoin.org:22555\` (once DNS is propagated)

---

## 0) Security warning (read this)

Never expose RPC to the public internet.

In your config:

- \`rpcbind=127.0.0.1\`
- \`rpcallowip=127.0.0.1\`

And at the firewall layer:

- do NOT open port \`22554\` inbound.

---

## 1) Get the code

If you were given the export tarball:

\`\`\`bash
cd ~
tar -xzf duckduckcoin-repo-with-patches.tar.gz
# should create ~/duckduckcoin/
\`\`\`

---

## 2) Install dependencies (Ubuntu 24.04)

\`\`\`bash
sudo apt update
sudo apt install -y \
  build-essential pkg-config \
  libboost-all-dev \
  libssl-dev \
  libdb++-dev libdb-dev \
  libevent-dev \
  zlib1g-dev
\`\`\`

---

## 3) Build \`duckduckcoind\`

\`\`\`bash
cd ~/duckduckcoin/src
make -f makefile.unix clean || true
make -f makefile.unix -j"$(nproc)" USE_UPNP=- CXXFLAGS='-std=gnu++11 -O2'

ls -lah duckduckcoind
\`\`\`

---

## 4) Create config

\`\`\`bash
mkdir -p ~/.duckduckcoin
nano ~/.duckduckcoin/duckduckcoin.conf
\`\`\`

Example (safe defaults):

\`\`\`ini
server=1
daemon=1
listen=1

# P2P
bind=0.0.0.0
port=22555

# Optional but recommended: advertise your public IP
# externalip=YOUR.PUBLIC.IP

# RPC (LOCAL ONLY)
rpcport=22554
rpcuser=duckduckrpc
rpcpassword=CHANGE_ME_TO_A_LONG_RANDOM_VALUE
rpcbind=127.0.0.1
rpcallowip=127.0.0.1

# Bootstrap peers
addnode=seed1.duckduckcoin.org:22555
# You can add more lines like:
# addnode=ANOTHER_NODE:22555

# Optional: disable UPnP (recommended)
upnp=0
\`\`\`

---

## 5) Firewall (ufw)

### On a public node

\`\`\`bash
sudo ufw allow 22555/tcp
sudo ufw deny 22554/tcp
sudo ufw allow 22/tcp
sudo ufw enable
sudo ufw status
\`\`\`

---

## 6) Router port forwarding (home networks)

If your node is behind a router/NAT, you must forward:

- TCP 22555 → your node’s LAN IP :22555

Also reserve a static DHCP lease for the node so its LAN IP doesn’t change.

---

## 7) Start the node

\`\`\`bash
~/duckduckcoin/src/duckduckcoind -daemon -datadir=$HOME/.duckduckcoin
\`\`\`

---

## 8) Verify it’s working

This codebase may not include a separate \`duckduckcoin-cli\`; use \`duckduckcoind\` for RPC:

\`\`\`bash
~/duckduckcoin/src/duckduckcoind -datadir=$HOME/.duckduckcoin getinfo
~/duckduckcoin/src/duckduckcoind -datadir=$HOME/.duckduckcoin getblockcount
~/duckduckcoin/src/duckduckcoind -datadir=$HOME/.duckduckcoin getconnectioncount
~/duckduckcoin/src/duckduckcoind -datadir=$HOME/.duckduckcoin getpeerinfo

tail -n 80 ~/.duckduckcoin/debug.log
\`\`\`

---

## FAQ

### What is a DNS seed?

A DNS seed is a domain (e.g. \`seed1.duckduckcoin.org\`) that resolves to known node IPs. New nodes use it to find peers when \`peers.dat\` is empty.

### Why keep RPC private?

RPC can control your node and wallet. If exposed publicly, attackers can try to exploit weak configs/passwords or any RPC vulnerabilities.

### How do I verify I’m on the right chain?

Confirm genesis hash at height 0:

\`\`\`bash
~/duckduckcoin/src/duckduckcoind -datadir=$HOME/.duckduckcoin getblockhash 0
\`\`\`

should return: \`6031650e6a6e1ec11e6d7871ccf93d06375469cf08f565d9fc5a0079e4ad92e3\`

### Where are the export files?

- \`duckduckcoin-repo-with-patches.tar.gz\` (source + patches)
- \`duckduckcoin-datadir-chainonly.tar.gz\` (blocks/chainstate, excludes wallet)
`;

const markdownComponents: Components = {
  a: ({ node, ...props }) => <a {...props} target="_blank" rel="noreferrer" />,
  code(props) {
    const { children, className, ...rest } = props;
    const isBlock = Boolean(className);
    if (isBlock) {
      return <code className={className} {...rest}>{children}</code>;
    }
    return <code {...rest}>{children}</code>;
  },
};

export default function ReadmeEmbed() {
  return (
    <article className="readme-copy">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
        {readme}
      </ReactMarkdown>
    </article>
  );
}
