/* ==========================================================================
   GitMastery - Core Application Logic
   ========================================================================== */

// 1. Git Commands Data Source
const GIT_COMMANDS = [
  {
    name: "git init",
    category: "setup",
    desc: "Create an empty Git repository or reinitialize an existing one. Creates a hidden .git folder.",
    syntax: "git init",
    visualizeCmd: "git init"
  },
  {
    name: "git clone",
    category: "setup",
    desc: "Clone a repository into a new directory from a remote URL like GitHub.",
    syntax: "git clone <url>",
    visualizeCmd: "git clone https://github.com/learn/git-demo.git"
  },
  {
    name: "git config",
    category: "setup",
    desc: "Configure Git settings including username and email globally or per repository.",
    syntax: "git config --global user.name \"Name\"",
    visualizeCmd: "git config --global user.name \"Student\""
  },
  {
    name: "git status",
    category: "basic",
    desc: "Show the working tree status: which files are untracked, modified, or staged for commit.",
    syntax: "git status",
    visualizeCmd: "git status"
  },
  {
    name: "git add",
    category: "basic",
    desc: "Add file contents to the staging area (index) preparing them for the next commit.",
    syntax: "git add <filename>  (or git add . for all)",
    visualizeCmd: "git add ."
  },
  {
    name: "git commit",
    category: "basic",
    desc: "Record a snapshot of the staged changes in the local repository commit history.",
    syntax: "git commit -m \"your message\"",
    visualizeCmd: "git commit -m 'feat: add homepage layout'"
  },
  {
    name: "git log",
    category: "basic",
    desc: "Show the commit history logs for the current active branch.",
    syntax: "git log --oneline",
    visualizeCmd: "git log"
  },
  {
    name: "git diff",
    category: "basic",
    desc: "Show changes between commits, commit and working tree, or working tree and staging.",
    syntax: "git diff",
    visualizeCmd: "git diff"
  },
  {
    name: "git branch",
    category: "branching",
    desc: "List, create, or delete branches in your repository.",
    syntax: "git branch <branch-name>",
    visualizeCmd: "git branch feature-login"
  },
  {
    name: "git checkout",
    category: "branching",
    desc: "Switch branches or restore working tree files. Used to move HEAD to different commits/branches.",
    syntax: "git checkout <branch-name>",
    visualizeCmd: "git checkout feature-login"
  },
  {
    name: "git switch",
    category: "branching",
    desc: "A modern, dedicated alternative to checkout for switching branches.",
    syntax: "git switch <branch-name>",
    visualizeCmd: "git checkout feature-login"
  },
  {
    name: "git merge",
    category: "branching",
    desc: "Join two or more development histories (branches) together, merging changes into the current branch.",
    syntax: "git merge <branch-name>",
    visualizeCmd: "git merge feature-login"
  },
  {
    name: "git remote",
    category: "sharing",
    desc: "Manage connections to tracked remote repositories (like 'origin' pointing to GitHub).",
    syntax: "git remote add origin <url>",
    visualizeCmd: "git remote add origin https://github.com/student/git-demo.git"
  },
  {
    name: "git push",
    category: "sharing",
    desc: "Update remote refs (commits) using local refs. Sends your committed changes to GitHub.",
    syntax: "git push origin <branch-name>",
    visualizeCmd: "git push origin main"
  },
  {
    name: "git pull",
    category: "sharing",
    desc: "Fetch from and integrate (merge) another repository or local branch. Syncs your local code from GitHub.",
    syntax: "git pull origin <branch-name>",
    visualizeCmd: "git pull"
  },
  {
    name: "git fetch",
    category: "sharing",
    desc: "Download objects and refs from another repository without merging them into your working files.",
    syntax: "git fetch origin",
    visualizeCmd: "git fetch"
  },
  {
    name: "git reset",
    category: "undoing",
    desc: "Reset current HEAD to a specified state, optionally clearing staging or modified files (with --hard).",
    syntax: "git reset --hard HEAD",
    visualizeCmd: "git reset --hard"
  },
  {
    name: "git revert",
    category: "undoing",
    desc: "Revert an existing commit by generating a new, safe commit that applies the exact inverse changes.",
    syntax: "git revert <commit-hash>",
    visualizeCmd: "git revert"
  }
];

// 2. Quiz Questions Data Source
const QUIZ_QUESTIONS = [
  {
    question: "Which git command is used to start tracking a brand new local directory as a Git repository?",
    options: [
      "git clone",
      "git init",
      "git setup",
      "git start"
    ],
    correct: 1,
    explanation: "<code>git init</code> creates a new empty local Git repository by generating a hidden <code>.git</code> system directory inside your project folder."
  },
  {
    question: "How do you move a modified file named 'index.html' into the Staging Area?",
    options: [
      "git commit index.html",
      "git save index.html",
      "git add index.html",
      "git staging index.html"
    ],
    correct: 2,
    explanation: "<code>git add index.html</code> stages the changes, marking them as ready to be snapshot in the next commit."
  },
  {
    question: "What does the -m stand for in the command: git commit -m 'initial commit'?",
    options: [
      "Make project directory",
      "Message",
      "Modify files",
      "Main branch pointer"
    ],
    correct: 1,
    explanation: "The <code>-m</code> flag stands for 'Message'. It allows you to specify a inline commit description rather than opening a text editor."
  },
  {
    question: "Which command creates a new branch named 'feature' and immediately switches you to it?",
    options: [
      "git branch feature",
      "git checkout -b feature",
      "git merge feature",
      "git switch --create"
    ],
    correct: 1,
    explanation: "<code>git checkout -b feature</code> (or <code>git switch -c feature</code>) creates the branch and immediately checks it out into your working directory."
  },
  {
    question: "Which command safely pushes your local commits to a remote server (like GitHub) on the 'main' branch?",
    options: [
      "git upload origin main",
      "git pull origin main",
      "git send server main",
      "git push origin main"
    ],
    correct: 3,
    explanation: "<code>git push origin main</code> publishes your local repository's history to the remote destination named <code>origin</code> on the <code>main</code> branch."
  },
  {
    question: "What is the purpose of the 'git log' command?",
    options: [
      "To download files from GitHub",
      "To view the history of commits in the active branch",
      "To create a log of active files in staging",
      "To reset the repository configurations"
    ],
    correct: 1,
    explanation: "<code>git log</code> displays the chronological list of commits made in the active branch, helping you trace history."
  },
  {
    question: "Which git command is used to download an existing remote repository from GitHub to your local machine?",
    options: [
      "git clone &lt;url&gt;",
      "git init &lt;url&gt;",
      "git download &lt;url&gt;",
      "git pull &lt;url&gt;"
    ],
    correct: 0,
    explanation: "<code>git clone</code> downloads the repository, its branches, and complete history to a new folder on your computer."
  },
  {
    question: "What state is a file in if it was modified but has not been added to staging yet?",
    options: [
      "Committed",
      "Staged",
      "Tracked and Staged",
      "Modified (unstaged)"
    ],
    correct: 3,
    explanation: "A modified file holds local changes in the Working Directory. It must be added to Staging using <code>git add</code> before it can be committed."
  },
  {
    question: "How do you join the history of a branch named 'feature' into your current active branch?",
    options: [
      "git join feature",
      "git checkout feature",
      "git merge feature",
      "git pull feature"
    ],
    correct: 2,
    explanation: "<code>git merge feature</code> integrates the commits from the 'feature' branch into the currently checked-out branch."
  },
  {
    question: "What does running 'git pull' accomplish?",
    options: [
      "It pushes your local commits to GitHub",
      "It deletes the local workspace files",
      "It fetches updates from the remote repository and merges them into your active branch",
      "It configures your email address"
    ],
    correct: 2,
    explanation: "<code>git pull</code> is a combination of <code>git fetch</code> (fetching commits) and <code>git merge</code> (integrating them into your local branch)."
  }
];

// 3. Application State
let repoState = {
  initialized: true,
  currentBranch: "main",
  branches: ["main"],
  workspace: [
    { name: "index.html", status: "modified" },
    { name: "styles.css", status: "untracked" },
    { name: "logo.png", status: "untracked" }
  ],
  staged: [],
  commits: [
    { id: "c1", parent: null, msg: "Initial commit", hash: "a1b2c3d", branch: "main", remote: true }
  ],
  remoteCommits: [
    { id: "c1", parent: null, msg: "Initial commit", hash: "a1b2c3d", branch: "main" }
  ],
  configUser: "Student"
};

// Backup of Initial State for Resetting
const INITIAL_REPO_STATE = JSON.parse(JSON.stringify(repoState));

// Quiz State
let quizState = {
  currentQuestionIndex: 0,
  score: 0,
  hasAnswered: false
};

// 4. DOM Elements Cache
const DOM = {
  searchInput: document.getElementById("command-search"),
  tabsContainer: document.getElementById("category-tabs"),
  cardsContainer: document.getElementById("command-cards-container"),
  
  activeBranchName: document.getElementById("active-branch-name"),
  resetRepoBtn: document.getElementById("reset-repo-btn"),
  resetTutorial: document.getElementById("reset-tutorial"),
  
  workspaceFiles: document.getElementById("workspace-files"),
  stagingFiles: document.getElementById("staging-files"),
  stagingEmptyMsg: document.getElementById("staging-empty-msg"),
  lanesWrapper: document.getElementById("lanes-wrapper"),
  localCommitsGraph: document.getElementById("local-commits-graph"),
  remoteCommits: document.getElementById("remote-commits"),
  remoteEmptyMsg: document.getElementById("remote-empty-msg"),
  
  terminalOutput: document.getElementById("terminal-output-container"),
  terminalInput: document.getElementById("terminal-textbox"),
  terminalScreen: document.getElementById("terminal-screen"),
  quickActions: document.querySelectorAll(".action-btn"),
  
  quizWidget: document.getElementById("quiz-widget-container"),
  quizProgress: document.getElementById("quiz-progress-text"),
  
  toast: document.getElementById("toast-notify"),
  toastMessage: document.getElementById("toast-message"),
  
  navVisualizer: document.getElementById("nav-visualizer"),
  navCheatsheet: document.getElementById("nav-cheatsheet"),
  navQuiz: document.getElementById("nav-quiz")
};

/* ==========================================================================
   Initialization & Event Listeners
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // Setup Lucide Icons
  lucide.createIcons();
  
  // Render Cheat Sheet Commands
  renderCommandsList(GIT_COMMANDS);
  updateCategoryBadges();
  
  // Render Sandbox Playground
  renderPlayground();
  
  // Render Quiz Question
  renderQuizQuestion();
  
  // Setup Sidebar Search filter
  DOM.searchInput.addEventListener("input", filterCommands);
  
  // Setup Sidebar Tab filters
  DOM.tabsContainer.addEventListener("click", handleTabClick);
  
  // Setup Terminal input
  DOM.terminalInput.addEventListener("keydown", handleTerminalInput);
  
  // Terminal Quick buttons
  DOM.quickActions.forEach(btn => {
    btn.addEventListener("click", () => {
      const cmd = btn.getAttribute("data-cmd");
      executeMockCommand(cmd);
    });
  });
  
  // Reset buttons
  DOM.resetRepoBtn.addEventListener("click", resetRepository);
  DOM.resetTutorial.addEventListener("click", (e) => {
    e.preventDefault();
    resetRepository();
    writeTerminalLine("Tutorial progress reset completed.", "system");
  });
  
  // Sticky nav highlighting
  setupNavScrollSpy();
});

/* ==========================================================================
   Cheat Sheet Card Rendering & Filters
   ========================================================================== */

// Render command list
function renderCommandsList(commands) {
  DOM.cardsContainer.innerHTML = "";
  
  if (commands.length === 0) {
    DOM.cardsContainer.innerHTML = `
      <div style="text-align: center; color: var(--text-muted); padding: 2rem;">
        <p>No commands found matching search.</p>
      </div>
    `;
    return;
  }
  
  commands.forEach(cmd => {
    const card = document.createElement("div");
    card.className = "command-card";
    card.setAttribute("data-category", cmd.category);
    
    card.innerHTML = `
      <div class="card-header">
        <h4 class="command-name">${cmd.name}</h4>
        <span style="font-size:0.65rem; background:rgba(255,255,255,0.05); padding:0.15rem 0.4rem; border-radius:4px; text-transform:uppercase; color:var(--text-muted);">${cmd.category}</span>
      </div>
      <p class="command-desc">${cmd.desc}</p>
      <div class="code-block">
        <span>${cmd.syntax}</span>
        <button class="btn-small btn-copy" title="Copy Command" data-syntax="${cmd.syntax}">
          <i data-lucide="copy" size="12"></i>
        </button>
      </div>
      <div class="card-actions">
        <button class="btn-small btn-visualize" data-cmd="${cmd.visualizeCmd}">
          <i data-lucide="play" size="12"></i> Visualise
        </button>
      </div>
    `;
    
    // Add copy listener
    card.querySelector(".btn-copy").addEventListener("click", (e) => {
      e.stopPropagation();
      const syntax = e.currentTarget.getAttribute("data-syntax");
      navigator.clipboard.writeText(syntax).then(() => {
        showToast(`Copied: ${syntax}`);
      });
    });
    
    // Add visualize listener
    card.querySelector(".btn-visualize").addEventListener("click", (e) => {
      const visualCmd = e.currentTarget.getAttribute("data-cmd");
      executeMockCommand(visualCmd);
      
      // Auto scroll to terminal visualizer on small screens
      document.getElementById("playground").scrollIntoView({ behavior: 'smooth' });
    });
    
    DOM.cardsContainer.appendChild(card);
  });
  
  // Re-run lucide icons creation for newly injected buttons
  lucide.createIcons();
}

// Update category badges counts
function updateCategoryBadges() {
  const counts = { all: GIT_COMMANDS.length };
  GIT_COMMANDS.forEach(cmd => {
    counts[cmd.category] = (counts[cmd.category] || 0) + 1;
  });
  
  Object.keys(counts).forEach(cat => {
    const badge = document.getElementById(`badge-${cat}`);
    if (badge) badge.innerText = counts[cat];
  });
}

// Handle tab filtering
function handleTabClick(e) {
  const tab = e.target.closest(".category-tab");
  if (!tab) return;
  
  // Toggle Active style
  document.querySelectorAll(".category-tab").forEach(t => t.classList.remove("active"));
  tab.classList.add("active");
  
  filterCommands();
}

// Global Filter for Search + Tab
function filterCommands() {
  const query = DOM.searchInput.value.toLowerCase().trim();
  const activeTab = document.querySelector(".category-tab.active");
  const category = activeTab ? activeTab.getAttribute("data-category") : "all";
  
  const filtered = GIT_COMMANDS.filter(cmd => {
    const matchesSearch = cmd.name.toLowerCase().includes(query) || cmd.desc.toLowerCase().includes(query);
    const matchesCategory = (category === "all" || cmd.category === category);
    return matchesSearch && matchesCategory;
  });
  
  renderCommandsList(filtered);
}

// Custom Toast Message
function showToast(message) {
  DOM.toastMessage.innerText = message;
  DOM.toast.classList.add("show");
  
  setTimeout(() => {
    DOM.toast.classList.remove("show");
  }, 2000);
}

/* ==========================================================================
   Terminal Sandbox Simulator
   ========================================================================== */

// Write output line to terminal screen
function writeTerminalLine(text, type = "system") {
  const line = document.createElement("div");
  line.className = `output-line ${type}`;
  
  if (type === "command") {
    line.innerHTML = `<span>${text}</span>`;
  } else {
    line.innerHTML = text;
  }
  
  DOM.terminalOutput.appendChild(line);
  
  // Auto scroll terminal to bottom
  DOM.terminalScreen.scrollTop = DOM.terminalScreen.scrollHeight;
}

// Handle Enter press inside terminal input
function handleTerminalInput(e) {
  if (e.key === "Enter") {
    const cmd = DOM.terminalInput.value.trim();
    if (cmd) {
      executeMockCommand(cmd);
      DOM.terminalInput.value = "";
    }
  }
}

// Core Execution Routing for Mock Commands
function executeMockCommand(cmdText) {
  writeTerminalLine(cmdText, "command");
  
  const tokens = cmdText.split(/\s+/);
  const baseCmd = tokens[0];
  
  if (baseCmd !== "git") {
    if (cmdText.toLowerCase() === "clear") {
      DOM.terminalOutput.innerHTML = "";
      return;
    }
    writeTerminalLine(`bash: ${baseCmd}: command not found. (Use 'git <command>' or click cards)`, "error");
    return;
  }
  
  if (!repoState.initialized && tokens[1] !== "init" && tokens[1] !== "clone") {
    writeTerminalLine("fatal: not a git repository (or any of the parent directories): .git. Run 'git init' first.", "error");
    return;
  }
  
  const subCmd = tokens[1];
  
  switch(subCmd) {
    case "init":
      runGitInit();
      break;
    case "status":
      runGitStatus();
      break;
    case "add":
      const fileArg = tokens.slice(2).join(" ");
      runGitAdd(fileArg);
      break;
    case "commit":
      // Extract commit message
      const msgMatch = cmdText.match(/-(?:m|message)\s+["'](.+?)["']/);
      const commitMsg = msgMatch ? msgMatch[1] : null;
      runGitCommit(commitMsg);
      break;
    case "branch":
      const branchName = tokens[2];
      runGitBranch(branchName);
      break;
    case "checkout":
    case "switch":
      const checkoutArg = tokens[2];
      runGitCheckout(checkoutArg);
      break;
    case "merge":
      const mergeBranchName = tokens[2];
      runGitMerge(mergeBranchName);
      break;
    case "push":
      runGitPush();
      break;
    case "pull":
      runGitPull();
      break;
    case "reset":
      const isHard = cmdText.includes("--hard");
      runGitReset(isHard);
      break;
    case "log":
      runGitLog();
      break;
    case "diff":
      runGitDiff();
      break;
    case undefined:
      writeTerminalLine("git: missing subcommand. Try 'git status' or 'git help'", "error");
      break;
    default:
      writeTerminalLine(`git: '${subCmd}' is not a recognized mock command here. Check the guide cards on the left.`, "error");
  }
  
  // Re-draw playground elements representing new state
  renderPlayground();
}

/* ==========================================================================
   Git Subcommand Realizations
   ========================================================================== */

function runGitInit() {
  if (repoState.initialized) {
    writeTerminalLine("Reinitialized existing Git repository in c:/Users/jaipa/Desktop/test/.git/", "success");
  } else {
    repoState.initialized = true;
    writeTerminalLine("Initialized empty Git repository in c:/Users/jaipa/Desktop/test/.git/", "success");
  }
}

function runGitStatus() {
  let output = "";
  
  if (repoState.workspace.length === 0 && repoState.staged.length === 0) {
    writeTerminalLine(`On branch ${repoState.currentBranch}\nnothing to commit, working tree clean`, "success");
    return;
  }
  
  writeTerminalLine(`On branch <span style="color:var(--accent-purple); font-weight:bold;">${repoState.currentBranch}</span>`, "system");
  
  // Print staged
  if (repoState.staged.length > 0) {
    output = `Changes to be committed:\n  (use "git restore --staged <file>..." to unstage)\n`;
    repoState.staged.forEach(f => {
      output += `\t<span style="color:var(--accent-emerald);">new file:   ${f.name}</span>\n`;
    });
    writeTerminalLine(output, "system");
  }
  
  // Print unstaged / untracked
  const untracked = repoState.workspace.filter(f => f.status === "untracked");
  const modified = repoState.workspace.filter(f => f.status === "modified");
  
  if (modified.length > 0) {
    output = `Changes not staged for commit:\n  (use "git add <file>..." to update what will be committed)\n`;
    modified.forEach(f => {
      output += `\t<span style="color:var(--accent-rose);">modified:   ${f.name}</span>\n`;
    });
    writeTerminalLine(output, "system");
  }
  
  if (untracked.length > 0) {
    output = `Untracked files:\n  (use "git add <file>..." to include in what will be committed)\n`;
    untracked.forEach(f => {
      output += `\t<span style="color:var(--accent-amber);">${f.name}</span>\n`;
    });
    writeTerminalLine(output, "system");
  }
}

function runGitAdd(fileArg) {
  if (!fileArg) {
    writeTerminalLine("Nothing specified, nothing added. Maybe you meant 'git add . '?", "error");
    return;
  }
  
  if (repoState.workspace.length === 0) {
    writeTerminalLine("No files in working directory to stage.", "system");
    return;
  }
  
  if (fileArg === "." || fileArg === "*") {
    // Stage all files
    repoState.workspace.forEach(f => {
      if (f.status === "untracked" || f.status === "modified") {
        repoState.staged.push({ name: f.name, originStatus: f.status });
      }
    });
    repoState.workspace = [];
    writeTerminalLine("Staged all workspace files successfully.", "success");
    showToast("Files added to Staging Area!");
  } else {
    // Stage specific file
    const fileIdx = repoState.workspace.findIndex(f => f.name === fileArg);
    if (fileIdx > -1) {
      const target = repoState.workspace[fileIdx];
      repoState.staged.push({ name: target.name, originStatus: target.status });
      repoState.workspace.splice(fileIdx, 1);
      writeTerminalLine(`Staged file: ${fileArg}`, "success");
      showToast(`Staged ${fileArg}`);
    } else {
      writeTerminalLine(`fatal: pathspec '${fileArg}' did not match any files`, "error");
    }
  }
}

function runGitCommit(message) {
  if (repoState.staged.length === 0) {
    writeTerminalLine("nothing to commit, working tree clean (no files staged for commit)", "error");
    return;
  }
  
  const commitMsg = message || `Commit #${repoState.commits.length + 1}`;
  const commitHash = Math.random().toString(16).substring(2, 9);
  
  // Create commit
  const activeCommits = repoState.commits.filter(c => c.branch === repoState.currentBranch);
  const parentId = activeCommits.length > 0 ? activeCommits[activeCommits.length - 1].id : null;
  
  const newCommit = {
    id: `c${repoState.commits.length + 1}`,
    parent: parentId,
    msg: commitMsg,
    hash: commitHash,
    branch: repoState.currentBranch,
    remote: false
  };
  
  repoState.commits.push(newCommit);
  
  // Clear staging area
  const filesCount = repoState.staged.length;
  repoState.staged = [];
  
  writeTerminalLine(`[${repoState.currentBranch} ${commitHash}] ${commitMsg}\n ${filesCount} files changed, insertions(+)`, "success");
  showToast(`Committed changes: ${commitHash}`);
}

function runGitBranch(branchName) {
  if (!branchName) {
    // List branches
    let output = "Available branches:\n";
    repoState.branches.forEach(b => {
      const mark = b === repoState.currentBranch ? "* " : "  ";
      const color = b === repoState.currentBranch ? "var(--accent-cyan)" : "var(--text-muted)";
      output += `<span style="color:${color}; font-weight:bold;">${mark}${b}</span>\n`;
    });
    writeTerminalLine(output, "system");
    return;
  }
  
  if (repoState.branches.includes(branchName)) {
    writeTerminalLine(`fatal: A branch named '${branchName}' already exists.`, "error");
    return;
  }
  
  repoState.branches.push(branchName);
  writeTerminalLine(`Created branch: '${branchName}'`, "success");
  showToast(`Branch ${branchName} created`);
}

function runGitCheckout(branchName) {
  if (!branchName) {
    writeTerminalLine("fatal: branch name required.", "error");
    return;
  }
  
  if (branchName === "-b") {
    writeTerminalLine("To create a branch, run 'git checkout -b <name>' or click card", "error");
    return;
  }
  
  // Handle 'git checkout -b branch-name' shortcut
  if (branchName.startsWith("-b ")) {
    const newBName = branchName.replace("-b ", "").trim();
    runGitBranch(newBName);
    runGitCheckout(newBName);
    return;
  }
  
  if (!repoState.branches.includes(branchName)) {
    // If it looks like 'git checkout -b name' but checkoutArg had whitespace trimmed
    writeTerminalLine(`error: pathspec '${branchName}' did not match any file(s) known to git.\nIf you wanted to create a branch, use 'git checkout -b ${branchName}'`, "error");
    return;
  }
  
  repoState.currentBranch = branchName;
  writeTerminalLine(`Switched to branch '${branchName}'`, "success");
  showToast(`Checked out ${branchName}`);
}

function runGitMerge(targetBranch) {
  if (!targetBranch) {
    writeTerminalLine("fatal: branch name to merge is required.", "error");
    return;
  }
  
  if (!repoState.branches.includes(targetBranch)) {
    writeTerminalLine(`merge: branch '${targetBranch}' not found.`, "error");
    return;
  }
  
  if (targetBranch === repoState.currentBranch) {
    writeTerminalLine("Already up to date.", "system");
    return;
  }
  
  // Find head commit of target branch
  const targetCommits = repoState.commits.filter(c => c.branch === targetBranch);
  if (targetCommits.length === 0) {
    writeTerminalLine(`Branch '${targetBranch}' has no commits to merge.`, "error");
    return;
  }
  
  const targetHead = targetCommits[targetCommits.length - 1];
  
  // Find head of current branch
  const currentCommits = repoState.commits.filter(c => c.branch === repoState.currentBranch);
  const currentHead = currentCommits.length > 0 ? currentCommits[currentCommits.length - 1] : null;
  
  // Create a merge commit
  const mergeHash = Math.random().toString(16).substring(2, 9);
  const newCommit = {
    id: `c${repoState.commits.length + 1}`,
    parent: currentHead ? currentHead.id : null,
    mergeParent: targetHead.id,
    msg: `Merge branch '${targetBranch}' into ${repoState.currentBranch}`,
    hash: mergeHash,
    branch: repoState.currentBranch,
    remote: false
  };
  
  repoState.commits.push(newCommit);
  writeTerminalLine(`Updating ${currentHead ? currentHead.hash : 'HEAD'}..${targetHead.hash}\nFast-forward merge executed.\nMerge commit: ${mergeHash}`, "success");
  showToast(`Merged ${targetBranch}!`);
}

function runGitPush() {
  // Sync all local commits with remote
  let pushedCount = 0;
  
  repoState.commits.forEach(localC => {
    // Check if commit already pushed
    const isPushed = repoState.remoteCommits.some(remoteC => remoteC.hash === localC.hash);
    if (!isPushed) {
      repoState.remoteCommits.push({
        id: localC.id,
        parent: localC.parent,
        msg: localC.msg,
        hash: localC.hash,
        branch: localC.branch
      });
      localC.remote = true;
      pushedCount++;
    }
  });
  
  if (pushedCount > 0) {
    writeTerminalLine(`Enumerating objects: ${pushedCount * 3}, done.\nWriting objects: 100%, done.\nTo https://github.com/student/git-demo.git\n * [new branch]      ${repoState.currentBranch} -> ${repoState.currentBranch}`, "success");
    showToast("Commits pushed to GitHub!");
  } else {
    writeTerminalLine("Everything up-to-date", "system");
  }
}

function runGitPull() {
  let pulledCount = 0;
  
  repoState.remoteCommits.forEach(remoteC => {
    const isLocal = repoState.commits.some(localC => localC.hash === remoteC.hash);
    if (!isLocal) {
      repoState.commits.push({
        id: remoteC.id,
        parent: remoteC.parent,
        msg: remoteC.msg,
        hash: remoteC.hash,
        branch: remoteC.branch,
        remote: true
      });
      pulledCount++;
    }
  });
  
  if (pulledCount > 0) {
    writeTerminalLine(`Updating branch repo...\nFast-forwarded ${pulledCount} commits from remote.`, "success");
    showToast(`Pulled ${pulledCount} commits!`);
  } else {
    writeTerminalLine("Already up to date.", "system");
  }
}

function runGitReset(isHard) {
  if (isHard) {
    // Reset staging and workspace (clear everything and reset to initial files)
    repoState.staged = [];
    repoState.workspace = [
      { name: "index.html", status: "modified" },
      { name: "styles.css", status: "untracked" },
      { name: "logo.png", status: "untracked" }
    ];
    writeTerminalLine("HEAD is now at current local state (Hard reset applied, uncommitted changes discarded).", "success");
  } else {
    // Soft reset staging files back to workspace
    repoState.staged.forEach(sf => {
      repoState.workspace.push({ name: sf.name, status: sf.originStatus });
    });
    repoState.staged = [];
    writeTerminalLine("Staged changes reverted to Working Directory successfully.", "success");
  }
  showToast("Repository reset executed");
}

function runGitLog() {
  // Filter commits belonging to the active branch or parents
  // Simple: Show commits in current branch in reverse order
  const activeCommits = repoState.commits
    .filter(c => c.branch === repoState.currentBranch)
    .slice()
    .reverse();
    
  if (activeCommits.length === 0) {
    writeTerminalLine("No commits recorded on this branch.", "system");
    return;
  }
  
  let output = "Commit history:\n";
  activeCommits.forEach(c => {
    const rMark = c.remote ? ` <span style="color:var(--accent-cyan); font-size:0.75rem;">(origin/${c.branch})</span>` : "";
    output += `<code style="color:var(--accent-cyan); font-weight:bold;">${c.hash}</code> - ${c.msg}${rMark}\n`;
  });
  writeTerminalLine(output, "system");
}

function runGitDiff() {
  if (repoState.workspace.length === 0) {
    writeTerminalLine("No unstaged modifications to show.", "system");
    return;
  }
  
  let output = "Showing differences:\n";
  repoState.workspace.forEach(f => {
    if (f.status === "modified") {
      output += `<span style="color:var(--accent-rose);">--- a/${f.name}</span>\n`;
      output += `<span style="color:var(--accent-emerald);">+++ b/${f.name}</span>\n`;
      output += `<span style="color:var(--accent-rose);">- old content</span>\n`;
      output += `<span style="color:var(--accent-emerald);">+ new changes</span>\n`;
    } else {
      output += `<span style="color:var(--accent-amber);">File ${f.name} is untracked. No diff generated.</span>\n`;
    }
  });
  writeTerminalLine(output, "system");
}

// Reset entire playground
function resetRepository() {
  repoState = JSON.parse(JSON.stringify(INITIAL_REPO_STATE));
  renderPlayground();
  writeTerminalLine("Local and Remote repository states reinitialized.", "system");
  showToast("Workspace reloaded!");
}

/* ==========================================================================
   Visualizer Renderer Engine (Draws Commit Nodes & Lines)
   ========================================================================== */

function renderPlayground() {
  // 1. Update Head title
  DOM.activeBranchName.innerText = repoState.currentBranch;
  
  // Update indicator color based on branch
  const activeColor = repoState.currentBranch === "main" ? "var(--accent-cyan)" : "var(--accent-purple)";
  document.querySelector(".branch-indicator").style.color = activeColor;
  document.querySelector(".branch-indicator").style.borderColor = activeColor.replace(")", ", 0.2)");
  document.querySelector(".branch-indicator .dot").style.backgroundColor = activeColor;
  document.querySelector(".branch-indicator .dot").style.boxShadow = `0 0 8px ${activeColor}`;
  
  // 2. Render Workspace files
  DOM.workspaceFiles.innerHTML = "";
  if (repoState.workspace.length === 0) {
    DOM.workspaceFiles.innerHTML = `
      <div style="font-size: 0.7rem; color: var(--text-muted); text-align: center; margin: auto;">
        Directory Clean
      </div>
    `;
  } else {
    repoState.workspace.forEach(f => {
      const fNode = document.createElement("div");
      fNode.className = `file-node ${f.status}`;
      fNode.innerHTML = `
        <i data-lucide="${f.status === 'untracked' ? 'file-warning' : 'file-edit'}" size="12"></i>
        <span>${f.name}</span>
      `;
      DOM.workspaceFiles.appendChild(fNode);
    });
  }
  
  // 3. Render Staging files
  DOM.stagingFiles.innerHTML = "";
  if (repoState.staged.length === 0) {
    DOM.stagingFiles.appendChild(DOM.stagingEmptyMsg);
    DOM.stagingEmptyMsg.style.display = "block";
  } else {
    repoState.staged.forEach(f => {
      const fNode = document.createElement("div");
      fNode.className = "file-node staged";
      fNode.innerHTML = `
        <i data-lucide="file-check" size="12"></i>
        <span>${f.name}</span>
      `;
      DOM.stagingFiles.appendChild(fNode);
    });
  }
  
  // 4. Render Local Commits Graph
  renderCommitTree();
  
  // 5. Render Remote status
  DOM.remoteCommits.innerHTML = "";
  if (repoState.remoteCommits.length === 0) {
    DOM.remoteCommits.appendChild(DOM.remoteEmptyMsg);
    DOM.remoteEmptyMsg.style.display = "block";
  } else {
    repoState.remoteCommits.forEach(c => {
      const node = document.createElement("div");
      node.style.background = c.branch === "main" ? "rgba(0, 240, 255, 0.1)" : "rgba(157, 78, 221, 0.1)";
      node.style.border = c.branch === "main" ? "1px solid var(--accent-cyan)" : "1px solid var(--accent-purple)";
      node.style.borderRadius = "var(--border-radius-sm)";
      node.style.padding = "0.4rem 0.6rem";
      node.style.width = "90%";
      node.style.fontSize = "0.7rem";
      node.style.fontFamily = "var(--font-mono)";
      node.style.display = "flex";
      node.style.flexDirection = "column";
      node.style.gap = "0.15rem";
      node.style.animation = "popIn 0.3s ease";
      
      node.innerHTML = `
        <span style="font-weight:700; color:#fff;">[${c.branch}] ${c.hash}</span>
        <span style="color:var(--text-muted); overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${c.msg}</span>
      `;
      DOM.remoteCommits.appendChild(node);
    });
  }
  
  // Reapply Lucide Icons
  lucide.createIcons();
}

// Draw the branches and commits circles and linking lines
function renderCommitTree() {
  DOM.lanesWrapper.innerHTML = "";
  
  // Define coordinate calculations
  // Available Lanes are 'main' and any branch names. Let's list active branches dynamically
  const uniqueBranches = repoState.branches;
  
  // Draw branch lanes (HTML layout)
  uniqueBranches.forEach((bName, index) => {
    const lane = document.createElement("div");
    lane.className = "branch-lane";
    lane.id = `lane-${bName}`;
    lane.innerHTML = `
      <span class="lane-label">${bName}</span>
      <div class="commits-row" id="commits-row-${bName}"></div>
    `;
    DOM.lanesWrapper.appendChild(lane);
  });
  
  // Place commit circles into lanes
  const commitNodesMap = {}; // store screen positions of commit circles
  
  // Sort commits so they render horizontally in sequence
  repoState.commits.forEach((commit, index) => {
    const rowEl = document.getElementById(`commits-row-${commit.branch}`);
    if (!rowEl) return;
    
    const node = document.createElement("div");
    const isMain = commit.branch === "main";
    node.className = `commit-node ${isMain ? 'main-commit' : ''}`;
    node.id = `node-${commit.id}`;
    node.setAttribute("data-hash", commit.hash);
    
    // Remote icon indicator
    let remoteMark = "";
    if (commit.remote) {
      remoteMark = `<i data-lucide="cloud" size="10" style="position:absolute; top:-12px; color:var(--accent-cyan);"></i>`;
    }
    
    node.innerHTML = `
      ${remoteMark}
      <div class="tooltip">
        <strong>${commit.msg}</strong><br>
        Hash: ${commit.hash}<br>
        Branch: ${commit.branch}
      </div>
    `;
    
    // Event listener to show details in terminal when clicked
    node.addEventListener("click", () => {
      writeTerminalLine(`Commit inspection:\nHash: ${commit.hash}\nMessage: ${commit.msg}\nBranch: ${commit.branch}\nStatus: ${commit.remote ? 'Pushed to GitHub' : 'Local repo only'}`, "system");
    });
    
    rowEl.appendChild(node);
  });
  
  // We draw connection lines. Since rendering inside flex rows is variable, 
  // we can draw connection lines using SVG overlay inside local-commits-graph container!
  setTimeout(() => {
    drawSVGConnectors();
  }, 50); // timeout to let elements sit in DOM for coords reading
}

function drawSVGConnectors() {
  // Clear any existing SVG overlays
  const oldSvg = DOM.localCommitsGraph.querySelector(".svg-connectors");
  if (oldSvg) oldSvg.remove();
  
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "svg-connectors");
  svg.style.position = "absolute";
  svg.style.top = "0";
  svg.style.left = "0";
  svg.style.width = "100%";
  svg.style.height = "100%";
  svg.style.pointerEvents = "none";
  svg.style.zIndex = "1";
  
  DOM.localCommitsGraph.appendChild(svg);
  
  const graphRect = DOM.localCommitsGraph.getBoundingClientRect();
  
  repoState.commits.forEach(commit => {
    const nodeEl = document.getElementById(`node-${commit.id}`);
    if (!nodeEl) return;
    
    const nodeRect = nodeEl.getBoundingClientRect();
    const childX = (nodeRect.left + nodeRect.width/2) - graphRect.left;
    const childY = (nodeRect.top + nodeRect.height/2) - graphRect.top;
    
    // Draw line to parent commit
    if (commit.parent) {
      const parentEl = document.getElementById(`node-${commit.parent}`);
      if (parentEl) {
        const parentRect = parentEl.getBoundingClientRect();
        const parentX = (parentRect.left + parentRect.width/2) - graphRect.left;
        const parentY = (parentRect.top + parentRect.height/2) - graphRect.top;
        
        createLine(parentX, parentY, childX, childY, commit.remote, svg);
      }
    }
    
    // Draw line to merge parent if it's a merge commit
    if (commit.mergeParent) {
      const parentEl = document.getElementById(`node-${commit.mergeParent}`);
      if (parentEl) {
        const parentRect = parentEl.getBoundingClientRect();
        const parentX = (parentRect.left + parentRect.width/2) - graphRect.left;
        const parentY = (parentRect.top + parentRect.height/2) - graphRect.top;
        
        createLine(parentX, parentY, childX, childY, commit.remote, svg, true);
      }
    }
  });
}

function createLine(x1, y1, x2, y2, isRemote, svg, isMerge = false) {
  const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
  line.setAttribute("x1", x1);
  line.setAttribute("y1", y1);
  line.setAttribute("x2", x2);
  line.setAttribute("y2", y2);
  
  // Styling
  line.setAttribute("stroke", isRemote ? "rgba(0, 240, 255, 0.4)" : "rgba(157, 78, 221, 0.4)");
  line.setAttribute("stroke-width", "3");
  if (isMerge) {
    line.setAttribute("stroke-dasharray", "4,4"); // dashed line for merge tracks
    line.setAttribute("stroke", "rgba(16, 185, 129, 0.5)"); // green/emerald for merge links
  }
  
  svg.appendChild(line);
}

// Handle window resizing to redraw lines correctly
window.addEventListener("resize", () => {
  drawSVGConnectors();
});

/* ==========================================================================
   Git Quiz Module
   ========================================================================== */

function renderQuizQuestion() {
  DOM.quizWidget.innerHTML = "";
  
  if (quizState.currentQuestionIndex >= QUIZ_QUESTIONS.length) {
    renderQuizResults();
    return;
  }
  
  const qData = QUIZ_QUESTIONS[quizState.currentQuestionIndex];
  DOM.quizProgress.innerText = `Question ${quizState.currentQuestionIndex + 1} of ${QUIZ_QUESTIONS.length}`;
  
  const questionBox = document.createElement("div");
  questionBox.className = "quiz-question";
  questionBox.innerHTML = `<p>${qData.question}</p>`;
  DOM.quizWidget.appendChild(questionBox);
  
  const optionsBox = document.createElement("div");
  optionsBox.className = "quiz-options";
  
  qData.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.className = "quiz-option";
    btn.innerHTML = `
      <div class="quiz-circle">${String.fromCharCode(65 + idx)}</div>
      <span>${opt}</span>
    `;
    
    btn.addEventListener("click", () => handleQuizAnswer(idx, btn));
    optionsBox.appendChild(btn);
  });
  
  DOM.quizWidget.appendChild(optionsBox);
  quizState.hasAnswered = false;
}

function handleQuizAnswer(selectedIndex, selectedBtn) {
  if (quizState.hasAnswered) return;
  quizState.hasAnswered = true;
  
  const qData = QUIZ_QUESTIONS[quizState.currentQuestionIndex];
  const correctIdx = qData.correct;
  
  // Highlight chosen option
  if (selectedIndex === correctIdx) {
    selectedBtn.classList.add("correct");
    quizState.score++;
    showToast("Correct Answer! 🎉");
  } else {
    selectedBtn.classList.add("incorrect");
    // Show correct choice too
    const options = DOM.quizWidget.querySelectorAll(".quiz-option");
    options[correctIdx].classList.add("correct");
    showToast("Incorrect answer!");
  }
  
  // Show educational explanation
  const expBox = document.createElement("div");
  expBox.style.marginTop = "1rem";
  expBox.style.padding = "0.75rem";
  expBox.style.background = "rgba(255, 255, 255, 0.02)";
  expBox.style.borderRadius = "var(--border-radius-sm)";
  expBox.style.border = "1px solid rgba(255,255,255,0.05)";
  expBox.style.fontSize = "0.85rem";
  expBox.style.color = "var(--text-muted)";
  expBox.innerHTML = `<strong>Explanation:</strong> ${qData.explanation}`;
  
  DOM.quizWidget.appendChild(expBox);
  
  // Add Next Button
  const nextBtn = document.createElement("button");
  nextBtn.className = "quiz-btn-reset";
  nextBtn.style.marginTop = "1rem";
  nextBtn.innerText = quizState.currentQuestionIndex === QUIZ_QUESTIONS.length - 1 ? "Show Results" : "Next Question";
  nextBtn.addEventListener("click", () => {
    quizState.currentQuestionIndex++;
    renderQuizQuestion();
  });
  DOM.quizWidget.appendChild(nextBtn);
  
  // Sync Icons
  lucide.createIcons();
}

function renderQuizResults() {
  DOM.quizProgress.innerText = "Challenge Finished";
  
  let badge = "Git Novice 🥚";
  if (quizState.score === QUIZ_QUESTIONS.length) {
    badge = "Git Master 👑";
  } else if (quizState.score >= 3) {
    badge = "Git Practitioner ⚔️";
  }
  
  DOM.quizWidget.innerHTML = `
    <div class="quiz-result-view">
      <div class="result-badge">${badge.split(' ')[1]}</div>
      <h3 style="font-size: 1.5rem;">${badge.split(' ')[0]}</h3>
      <div class="result-score">Score: ${quizState.score} / ${QUIZ_QUESTIONS.length}</div>
      <p style="color:var(--text-muted); font-size:0.9rem; max-width:300px; margin: 0.5rem auto;">
        ${quizState.score === QUIZ_QUESTIONS.length ? 
          "Perfect score! You understand branching, staging, and commit tracking perfectly!" : 
          "Great job! Review the command cheat sheets on the left to learn more about the ones you missed."}
      </p>
      <button class="quiz-btn-reset" id="btn-restart-quiz">Restart Challenge</button>
    </div>
  `;
  
  document.getElementById("btn-restart-quiz").addEventListener("click", () => {
    quizState.currentQuestionIndex = 0;
    quizState.score = 0;
    quizState.hasAnswered = false;
    renderQuizQuestion();
  });
}

/* ==========================================================================
   Navigation Spy Scroll Highlight
   ========================================================================== */

function setupNavScrollSpy() {
  const sections = {
    playground: DOM.navVisualizer,
    cheatsheet: DOM.navCheatsheet,
    quiz: DOM.navQuiz
  };
  
  window.addEventListener("scroll", () => {
    let scrollPos = window.scrollY || document.documentElement.scrollTop;
    
    // Check offsets
    const visualizerSec = document.getElementById("playground");
    const cheatsheetSec = document.getElementById("command-cheatsheet-section");
    const quizSec = document.getElementById("quiz");
    
    // Simple top-based highlights
    let activeSec = "playground";
    
    if (quizSec && scrollPos >= quizSec.offsetTop - 120) {
      activeSec = "quiz";
    } else if (cheatsheetSec && scrollPos >= cheatsheetSec.offsetTop - 120 && window.innerWidth < 1200) {
      activeSec = "cheatsheet";
    }
    
    // Toggle nav active classes
    Object.keys(sections).forEach(key => {
      if (sections[key]) {
        if (key === activeSec) {
          sections[key].classList.add("active");
        } else {
          sections[key].classList.remove("active");
        }
      }
    });
  });
}
