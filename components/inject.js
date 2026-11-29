/**
 * Injects shared navbar/footer at parse time (sync). Edit components/*.html and refresh — no build.
 * Serve the site over HTTP (e.g. npx serve .); file:// blocks component requests.
 */
(function () {
  var script = document.currentScript
  var componentsBase =
    script && script.src
      ? script.src.replace(/[/\\]inject\.js(?:\?.*)?$/, "/")
      : "components/"

  function resolveUrl(file) {
    if (/^https?:\/\//.test(file) || file.charAt(0) === "/") return file
    return componentsBase + file.replace(/^\.\//, "")
  }

  function fetchText(url) {
    var xhr = new XMLHttpRequest()
    xhr.open("GET", url, false)
    try {
      xhr.send(null)
    } catch (err) {
      throw new Error(
        "Component fetch failed — serve over HTTP (e.g. npx serve .), not file://: " +
          url,
      )
    }
    if (xhr.status !== 200 && xhr.status !== 0) {
      throw new Error("Component " + url + " returned HTTP " + xhr.status)
    }
    return xhr.responseText
  }

  function applyNavTheme(html, mount) {
    var theme = mount.getAttribute("data-nav-theme")
    if (theme !== "black") return html
    return html
      .replace(/\bnavbar white\b/g, "navbar black")
      .replace(/class="navbar-scroll-bg"\s*>/g, 'class="navbar-scroll-bg black">')
  }

  window.injectComponent = function (mountId, file) {
    var mount = document.getElementById(mountId)
    if (!mount) {
      console.warn("[inject] Missing mount #" + mountId)
      return
    }
    var html = fetchText(resolveUrl(file))
    if (mountId === "site-navbar") html = applyNavTheme(html, mount)
    mount.outerHTML = html
  }
})()