(function () {
  "use strict";

  // Update these two URLs before publishing your site.
  const SITE_CONFIG = {
    priceDisplay: "$12.99",
    freeDownloadUrl: "https://github.com/vigilantmaster/File-Copy-Threaded/releases/latest",
    stripePaymentLinkUrl: "https://buy.stripe.com/4gM28r22a4B966E3461gs00"
  };

  const PROFILES = {
    nvme: {
      threads: "12 (8–16+)",
      buffer: "2 MB (1–4 MB)",
      io: "Unbuffered Direct I/O (>= 4 MB)",
      retries: "1 retry • 150ms backoff",
      desc: "Maximizes queue depth across multi-channel flash and toggles FILE_FLAG_NO_BUFFERING on large files to prevent OS page-cache thrashing.",
      cli: 'copyapp.exe --cli --source "D:\\Assets" --dest "E:\\NVMeBackup" --profile nvme --verify-sha256'
    },
    hdd: {
      threads: "2 (1–2)",
      buffer: "8 MB (8–16 MB)",
      io: "Sequential Segment Streaming",
      retries: "2 retries • 300ms backoff",
      desc: "Restricts concurrency to prevent actuator arm thrashing on mechanical drives while streaming broad sequential segments.",
      cli: 'copyapp.exe --cli --source "D:\\Assets" --dest "F:\\HDD_Archive" --profile hdd --threads 2'
    },
    nas: {
      threads: "6 (4–8)",
      buffer: "4 MB (4–8 MB)",
      io: "SMB Pipeline + Drop Recovery",
      retries: "3 retries • 400ms backoff",
      desc: "Mitigates SMB high-latency protocol handshakes to saturate 1G/2.5G/10G local links with automatic transient network drop retries.",
      cli: 'copyapp.exe --cli --source "D:\\Assets" --dest "\\\\NAS\\Assets" --profile nas --log-csv "C:\\Logs\\nas.csv"'
    },
    cloud: {
      threads: "2 (2–4)",
      buffer: "1 MB (512 KB–2 MB)",
      io: "Rate-Limit Safe Concurrency",
      retries: "5 retries • 800ms exp. backoff",
      desc: "Throttles parallel sockets and injects exponential backoff to avoid API rate limits on OneDrive, Google Drive, and rclone mounts.",
      cli: 'copyapp.exe --cli --source "D:\\Docs" --dest "C:\\Users\\Me\\OneDrive\\Archive" --profile cloud'
    }
  };

  document.querySelectorAll("[data-price]").forEach((el) => {
    el.textContent = SITE_CONFIG.priceDisplay;
  });

  document.querySelectorAll("[data-download-link]").forEach((el) => {
    el.setAttribute("href", SITE_CONFIG.freeDownloadUrl);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });

  document.querySelectorAll("[data-buy-link]").forEach((el) => {
    const isPlaceholder = SITE_CONFIG.stripePaymentLinkUrl.includes("YOUR_PAYMENT_LINK_ID");
    el.setAttribute("href", isPlaceholder ? "#pricing" : SITE_CONFIG.stripePaymentLinkUrl);
    if (!isPlaceholder) {
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
    } else {
      el.addEventListener("click", (e) => {
        if (el.getAttribute("href") === "#pricing") {
          return;
        }
        e.preventDefault();
        alert("Configure SITE_CONFIG.stripePaymentLinkUrl in web/app.js with your live Stripe Payment Link.");
      });
    }
  });

  const tabButtons = document.querySelectorAll(".tab-btn");
  const elThreads = document.getElementById("prof-threads");
  const elBuffer = document.getElementById("prof-buffer");
  const elIo = document.getElementById("prof-io");
  const elRetries = document.getElementById("prof-retries");
  const elDesc = document.getElementById("prof-desc");
  const elCli = document.getElementById("prof-cli");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-profile");
      const profile = PROFILES[key];
      if (!profile) return;

      tabButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      elThreads.textContent = profile.threads;
      elBuffer.textContent = profile.buffer;
      elIo.textContent = profile.io;
      elRetries.textContent = profile.retries;
      elDesc.textContent = profile.desc;
      elCli.textContent = profile.cli;
    });
  });

  const btnCopyCli = document.getElementById("btn-copy-cli");
  if (btnCopyCli && elCli) {
    btnCopyCli.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(elCli.textContent);
        btnCopyCli.textContent = "Copied!";
        setTimeout(() => {
          btnCopyCli.textContent = "Copy CLI";
        }, 1600);
      } catch {
        btnCopyCli.textContent = "Select & Copy";
      }
    });
  }
})();

