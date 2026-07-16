(function () {
  "use strict";

  function showToast(message) {
    var toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(function () {
      toast.classList.remove("show");
    }, 2200);
  }

  function initToolbar() {
    var fullscreenBtn = document.getElementById("fullscreenBtn");
    var likeBtn = document.getElementById("likeBtn");
    var likeCount = document.getElementById("likeCount");
    var shareBtn = document.getElementById("shareBtn");
    var frame = document.getElementById("gameFrame");

    if (fullscreenBtn && frame) {
      fullscreenBtn.addEventListener("click", function () {
        if (frame.requestFullscreen) {
          frame.requestFullscreen().catch(function () {});
        }
      });
    }

    if (likeBtn && likeCount) {
      var baseLikes = 128;
      var liked = localStorage.getItem("tf_liked") === "1";
      function render() {
        likeCount.textContent = liked ? baseLikes + 1 : baseLikes;
        likeBtn.classList.toggle("liked", liked);
      }
      render();
      likeBtn.addEventListener("click", function () {
        liked = !liked;
        localStorage.setItem("tf_liked", liked ? "1" : "0");
        render();
      });
    }

    if (shareBtn) {
      shareBtn.addEventListener("click", function () {
        var url = window.location.href;
        if (navigator.share) {
          navigator.share({ title: "Escape Road 2", url: url }).catch(function () {});
          return;
        }
        if (navigator.clipboard) {
          navigator.clipboard
            .writeText(url)
            .then(function () {
              showToast("Link copied to clipboard!");
            })
            .catch(function () {
              showToast("Could not copy link");
            });
        }
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initToolbar();
  });
})();
