# Add npm global to PATH permanently
$npmPath = "C:\Users\sbhor\AppData\Roaming\npm"
[System.Environment]::SetEnvironmentVariable("PATH", $env:PATH + ";" + $npmPath, "User")

# Also add it to current session immediately
$env:PATH += ";$npmPath"

# Now run Claude Code
cd C:\SutraAI
claude
```

If that works, Claude Code will open and you will see something like:
```
╭─────────────────────────────────╮
│ Claude Code                     │
│ ...                             │
╰─────────────────────────────────╯

> 
```

Type your first instruction at the `>` prompt, for example:
```
fix the Next.js app in sutra-nextjs and get it running on localhost:3000
