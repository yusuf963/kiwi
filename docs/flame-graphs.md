https://nodejs.org/en/learn/diagnostics/flame-graphs

## How to Generate Flame Graphs for Node.js Applications

Follow these steps to generate and view flame graphs for your Node.js application:

### 1. Install Prerequisites

You need Node.js (v12+ recommended) and the [`0x`](https://github.com/davidmarkclements/0x) profiling tool:

```bash
npm install -g 0x
```

### 2. Run Your Application with 0x

Instead of running your app with `node`, use `0x`:

```bash
0x your-app.js
```

Or, for apps with arguments:

```bash
0x your-app.js --your-args
```

### 3. Wait for Profiling to Complete

- Interact with your app as needed to generate load.
- Stop the process with `Ctrl+C` when done.

### 4. View the Flame Graph

- After profiling, `0x` generates a folder (e.g., `./0x-<pid>`) containing an `flamegraph.html` file.
- Open the HTML file in your browser:

```bash
open 0x-*/flamegraph.html
```

or

```bash
xdg-open 0x-*/flamegraph.html
```

### 5. Analyze the Results

- The flame graph visualizes CPU usage.
- The wider the block, the more time spent in that function.
- Hover over blocks for details.

### Resources

- [Node.js Flame Graphs Guide](https://nodejs.org/en/learn/diagnostics/flame-graphs)
- [0x Documentation](https://github.com/davidmarkclements/0x)
