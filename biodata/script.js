(function () {
  var DATA_FILE = "assets/biodata.json";

  function showError(message) {
    console.error("Biodata: " + message);
  }

  function applyData(data) {
    if (!data || typeof data !== "object") {
      showError("Data biodata tidak valid.");
      return;
    }

    var fields = {
      nama: "nama",
      tanggalLahir: "tanggalLahir",
      tempatLahir: "tempatLahir",
      jenisKelamin: "jenisKelamin",
      alamat: "alamat",
      noTelepon: "noTelepon",
      email: "email"
    };

    Object.keys(fields).forEach(function (key) {
      var field = fields[key];
      var value = data[field];

      if (value === undefined || value === null) {
        return;
      }

      if (key === "nama") {
        var title = document.querySelector(".hero h1");
        if (title && value) {
          title.textContent = value;
        }
        return;
      }

      var list = document.querySelector(".biodata-list");
      if (!list) {
        return;
      }

      var items = list.querySelectorAll("li");
      items.forEach(function (li) {
        var label = li.querySelector(".label");
        if (label && label.textContent.trim().toLowerCase() === key.replace(/([A-Z])/g, " $1").trim().toLowerCase()) {
          var val = li.querySelector(".value");
          if (val) {
            val.textContent = value;
          }
        }
      });
    });

    var foto = data.foto;
    if (foto) {
      var avatarImg = document.querySelector(".avatar-img");
      if (avatarImg) {
        avatarImg.src = "assets/" + foto;
      }
    }
  }

  function loadBiodata() {
    // Only load when the page actually has the biodata list.
    if (!document.querySelector(".biodata-list")) {
      return;
    }

    if (typeof fetch !== "function") {
      showError("Browser tidak mendukung fetch.");
      return;
    }

    fetch(DATA_FILE)
      .then(function (res) {
        if (!res.ok) {
          throw new Error("Gagal memuat data biodata.");
        }
        return res.json();
      })
      .then(function (data) {
        applyData(data);
        console.log("Biodata berhasil dimuat dari file.");
      })
      .catch(function (err) {
        showError("Tidak dapat memuat " + DATA_FILE + ". \n" + err.message);
      });
  }

  function initMobileMenu() {
    var toggles = document.querySelectorAll(".navbar-toggle");
    var links = document.querySelector(".navbar-links");

    if (!toggles.length || !links) {
      return;
    }

    function closeMenu() {
      links.classList.remove("open");
      toggles.forEach(function (btn) {
        btn.setAttribute("aria-expanded", "false");
      });
    }

    toggles.forEach(function (btn) {
      btn.setAttribute("aria-expanded", "false");
      btn.addEventListener("click", function () {
        var isOpen = links.classList.contains("open");
        btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });
    });

    links.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", function (event) {
      if (!links.classList.contains("open")) {
        return;
      }
      if (links.contains(event.target) || event.target.closest(".navbar-toggle")) {
        return;
      }
      closeMenu();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) {
        closeMenu();
      }
    });
  }

  function initMomentsLayout() {
    var grid = document.querySelector(".moments-grid");
    if (!grid) {
      return;
    }

    var cards = Array.prototype.slice.call(grid.querySelectorAll(".moment-card"));
    if (!cards.length) {
      return;
    }

    var timer = null;

    function unwrap() {
      if (!grid.classList.contains("moments-grid--balanced")) {
        return;
      }
      cards.forEach(function (card) {
        card.style.removeProperty("--tilt");
        card.style.marginTop = "";
        grid.appendChild(card);
      });
      grid.classList.remove("moments-grid--balanced");
    }

    function shuffled(list) {
      var copy = list.slice();
      for (var i = copy.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = copy[i];
        copy[i] = copy[j];
        copy[j] = tmp;
      }
      return copy;
    }

    function doBalance() {
      grid.classList.add("moments-grid--balanced");
      grid.innerHTML = "";

      var cols = [];
      var heights = [];
      var i;

      for (i = 0; i < 3; i++) {
        var col = document.createElement("div");
        col.className = "moment-col";
        grid.appendChild(col);
        cols.push(col);
        heights.push(0);
      }

      function srcOf(card) {
        var img = card.querySelector("img");
        return img ? (img.getAttribute("src") || "") : "";
      }
      function heightOf(card) {
        var img = card.querySelector("img");
        return img ? (img.naturalHeight || img.height || card.offsetHeight) : card.offsetHeight;
      }
      var studioCards = cards.filter(function (card) {
        return /foto%20studio/i.test(srcOf(card));
      });
      var penglipuranCards = cards.filter(function (card) {
        return /panglipuran/i.test(srcOf(card));
      });
      var campusCards = cards.filter(function (card) {
        return studioCards.indexOf(card) === -1 && penglipuranCards.indexOf(card) === -1;
      });

      // Randomize order within each group.
      campusCards = shuffled(campusCards);
      penglipuranCards = shuffled(penglipuranCards);
      studioCards = shuffled(studioCards);

      function placeGroup(group) {
        group.forEach(function (card) {
          var shortest = 0;
          for (var j = 1; j < cols.length; j++) {
            if (heights[j] < heights[shortest]) {
              shortest = j;
            }
          }
          card.style.setProperty("--tilt", (Math.random() * 2.4 - 1.2).toFixed(2) + "deg");
          card.style.marginTop = "0px";
          cols[shortest].appendChild(card);
          heights[shortest] += card.offsetHeight;
        });
      }

      placeGroup(campusCards);
      placeGroup(penglipuranCards);
      placeGroup(studioCards);
    }

    function balance() {
      if (window.innerWidth <= 992) {
        unwrap();
        return;
      }

      var imgs = Array.prototype.slice.call(grid.querySelectorAll("img"));
      var pending = imgs.filter(function (img) {
        return !img.complete;
      });
      if (pending.length) {
        var waited = 0;
        pending.forEach(function (img) {
          function done() {
            waited++;
            if (waited >= pending.length) {
              doBalance();
            }
          }
          img.addEventListener("load", done, { once: true });
          img.addEventListener("error", done, { once: true });
        });
      } else {
        doBalance();
      }
    }

    function onResize() {
      clearTimeout(timer);
      timer = setTimeout(balance, 200);
    }

    balance();
    window.addEventListener("load", balance);
    window.addEventListener("resize", onResize);
  }

  initMobileMenu();
  initMomentsLayout();
  loadBiodata();
})();
