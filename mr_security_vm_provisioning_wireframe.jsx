<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Mr Security - VM Provisioning</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    body { background-color: #071025; }
  </style>
</head>
<body class="flex items-center justify-center min-h-screen p-6">
  <div class="w-full max-w-5xl bg-[#0f2130] rounded-2xl shadow-2xl p-8">
    <!-- Header -->
    <div class="flex items-center gap-4 mb-6">
      <div class="w-12 h-12 bg-[#0b2a3b] rounded-full flex items-center justify-center border border-[#153244]">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2l7 3v5c0 5-3 9-7 11-4-2-7-6-7-11V5l7-3z" stroke="#9fd6b6" stroke-width="1.2" stroke-linejoin="round" />
          <path d="M12 11v2" stroke="#9fd6b6" stroke-width="1.4" stroke-linecap="round" />
        </svg>
      </div>
      <div>
        <h1 class="text-2xl font-semibold text-white">Mr Security</h1>
        <p class="text-sm text-[#a7bcc6]">Provisioning your secure virtual machine</p>
      </div>
      <div class="ml-auto text-sm text-[#9fd6b6] font-medium">Status: Provisioning</div>
    </div>

    <div class="grid grid-cols-12 gap-6">
      <!-- Left: Steps -->
      <div class="col-span-7 bg-[#0b222d] rounded-xl p-6">
        <h2 class="text-lg text-white font-semibold mb-4">Provisioning Steps</h2>
        <ol class="space-y-4">
          <li class="flex items-start gap-4">
            <div class="flex flex-col items-center">
              <div class="w-9 h-9 rounded-lg flex items-center justify-center bg-[#173b2e] border border-[#6bd3a0] animate-pulse">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="9" stroke="#8ff1c2" stroke-width="2" />
                </svg>
              </div>
              <div class="w-px h-8 bg-[#123240]"></div>
            </div>
            <div class="flex-1">
              <div class="flex items-center justify-between">
                <div>
                  <div class="text-sm font-semibold text-white">Creating VM Disk</div>
                  <div class="text-xs text-[#95aeb6]">Allocating virtual storage</div>
                </div>
                <div class="text-xs text-[#94cdb0]">In progress</div>
              </div>
              <div class="mt-3 h-2 w-full bg-[#071b23] rounded-full overflow-hidden">
                <div class="h-full w-1/2 bg-[#6bd3a0] rounded-full"></div>
              </div>
            </div>
          </li>
          <li class="flex items-start gap-4">
            <div class="flex flex-col items-center">
              <div class="w-9 h-9 rounded-lg flex items-center justify-center bg-[#071217] border border-[#1f3440]">
                <span class="text-sm text-[#8fb3bd]">2</span>
              </div>
              <div class="w-px h-8 bg-[#123240]"></div>
            </div>
            <div class="flex-1">
              <div class="flex items-center justify-between">
                <div>
                  <div class="text-sm font-semibold text-white">Configuring Firewall</div>
                  <div class="text-xs text-[#95aeb6]">Applying secure rules</div>
                </div>
                <div class="text-xs text-[#94cdb0]">Pending</div>
              </div>
              <div class="mt-3 h-2 w-full bg-[#071b23] rounded-full"></div>
            </div>
          </li>
          <li class="flex items-start gap-4">
            <div class="flex flex-col items-center">
              <div class="w-9 h-9 rounded-lg flex items-center justify-center bg-[#071217] border border-[#1f3440]">
                <span class="text-sm text-[#8fb3bd]">3</span>
              </div>
              <div class="w-px h-8 bg-[#123240]"></div>
            </div>
            <div class="flex-1">
              <div class="flex items-center justify-between">
                <div>
                  <div class="text-sm font-semibold text-white">Installing Antivirus</div>
                  <div class="text-xs text-[#95aeb6]">Setting up protections</div>
                </div>
                <div class="text-xs text-[#94cdb0]">Pending</div>
              </div>
              <div class="mt-3 h-2 w-full bg-[#071b23] rounded-full"></div>
            </div>
          </li>
          <li class="flex items-start gap-4">
            <div class="flex flex-col items-center">
              <div class="w-9 h-9 rounded-lg flex items-center justify-center bg-[#071217] border border-[#1f3440]">
                <span class="text-sm text-[#8fb3bd]">4</span>
              </div>
            </div>
            <div class="flex-1">
              <div class="flex items-center justify-between">
                <div>
                  <div class="text-sm font-semibold text-white">Setting up Encryption</div>
                  <div class="text-xs text-[#95aeb6]">Enabling full-disk encryption</div>
                </div>
                <div class="text-xs text-[#94cdb0]">Pending</div>
              </div>
              <div class="mt-3 h-2 w-full bg-[#071b23] rounded-full"></div>
            </div>
          </li>
        </ol>
        <div class="mt-6 flex items-center justify-between">
          <div class="text-sm text-[#a7c8c0]">Estimated time left: ≈ 45s</div>
          <div class="text-sm font-medium text-white">Overall: 45%</div>
        </div>
        <div class="mt-3 h-3 w-full bg-[#071b23] rounded-full overflow-hidden">
          <div class="h-full w-2/5 bg-gradient-to-r from-[#56d8a3] to-[#22a86b]"></div>
        </div>
      </div>

      <!-- Right: Summary -->
      <div class="col-span-5 bg-[#08191f] rounded-xl p-6 flex flex-col gap-4">
        <div class="flex items-center justify-between">
          <div>
            <div class="text-sm text-[#9fd6b6] font-semibold">Security Summary</div>
            <div class="text-xs text-[#bcdacf]">Current protections & configuration</div>
          </div>
          <div class="text-sm font-semibold text-white">45%</div>
        </div>
        <ul class="space-y-3">
          <li class="flex items-center justify-between">
            <div>
              <div class="text-sm text-white">Firewall</div>
              <div class="text-xs text-[#9fb9c2]">Applied default deny rules</div>
            </div>
            <div class="text-sm font-medium text-[#97b6bd]">Pending</div>
          </li>
          <li class="flex items-center justify-between">
            <div>
              <div class="text-sm text-white">Antivirus</div>
              <div class="text-xs text-[#9fb9c2]">Real-time scanning & signatures</div>
            </div>
            <div class="text-sm font-medium text-[#97b6bd]">Pending</div>
          </li>
          <li class="flex items-center justify-between">
            <div>
              <div class="text-sm text-white">Encryption</div>
              <div class="text-xs text-[#9fb9c2]">LUKS / FileVault</div>
            </div>
            <div class="text-sm font-medium text-[#97b6bd]">Pending</div>
          </li>
        </ul>
        <div class="pt-4 border-t border-[#0f2a33] flex gap-3">
          <button class="flex-1 py-3 rounded-lg bg-[#203038] text-[#d6e6de] text-sm font-semibold" disabled>Run VM (disabled)</button>
          <button class="flex-1 py-3 rounded-lg border border-[#234248] text-sm text-[#d6e6de]">Settings</button>
        </div>
      </div>
    </div>
    <div class="mt-6 text-xs text-[#8aa8af]">Tip: You can cancel provisioning at any time and resume later.</div>
  </div>
</body>
</html>
