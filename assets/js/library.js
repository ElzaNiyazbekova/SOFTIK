(function (root, makeLibrary) {
  if (typeof module === "object" && module.exports) {
    module.exports = makeLibrary(require("react"));
  } else if (root.React && root.ReactDOM) {
    makeLibrary(root.React).start(root.ReactDOM);
  }
})(globalThis, function (React) {
  "use strict";

  const h = React.createElement;
  const rooms = ["education", "courses", "interests", "project", "plans", "contact"];
  const languages = { kk: "Қазақша", ru: "Русский", en: "English" };

  function useSection() {
    const [section, setSection] = React.useState("home");

    React.useEffect(() => {
      function readHash() {
        const id = location.hash.slice(1);
        setSection(rooms.includes(id) || id === "site-map" || id === "about-elza" ? id : "home");
      }

      readHash();
      addEventListener("hashchange", readHash);
      return () => removeEventListener("hashchange", readHash);
    }, []);

    return section;
  }

  function Header({ lang, atRoot, languageLabel }) {
    const section = useSection();
    return h("header", { className: "site-header" },
      h("a", { className: "brand", href: "#home" }, "Elza"),
      h("nav", { className: "langs", "aria-label": languageLabel },
        h("ul", null, Object.entries(languages).map(([code, label]) => {
          const base = code === lang ? "" : (atRoot ? "" : "../") + code + "/";
          return h("li", { key: code },
            h("a", {
              href: base + "#" + section,
              lang: code,
              hrefLang: code,
              "data-lang-base": base,
              "aria-current": code === lang ? "true" : undefined
            }, label)
          );
        }))
      )
    );
  }

  function Ship() {
    return h("div", { className: "ship-scene", "aria-hidden": "true" },
      h("div", { className: "ship" },
        h("span", { className: "ship-mast ship-mast-main" }),
        h("span", { className: "ship-mast ship-mast-aft" }),
        h("span", { className: "ship-flag" }),
        h("span", { className: "ship-sail ship-sail-upper" }),
        h("span", { className: "ship-sail ship-sail-main" }),
        h("span", { className: "ship-sail ship-sail-aft" }),
        h("span", { className: "ship-sail ship-sail-jib" }),
        h("span", { className: "ship-hull" })
      )
    );
  }

  function PhotoStack({ count, index, select, turned, words, renderPage }) {
    const gesture = React.useRef(null);
    const wrap = position => (position + count) % count;
    const step = direction => select(wrap(index + direction));

    function onPointerDown(event) {
      if (!event.isPrimary || event.button !== 0) return;
      gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    }

    function onPointerUp(event) {
      const start = gesture.current;
      gesture.current = null;
      if (!start || start.id !== event.pointerId) return;
      const dx = event.clientX - start.x;
      const dy = event.clientY - start.y;
      if (Math.abs(dx) < 32 || Math.abs(dx) <= Math.abs(dy)) return;
      step(dx < 0 ? 1 : -1);
    }

    return h("div", { className: "page-stack" },
      h("ul", {
        className: "album-pages stack-pages" + (turned ? " has-turned" : ""),
        onDragStart: event => event.preventDefault(),
        onPointerDown, onPointerUp,
        onPointerCancel: () => { gesture.current = null; }
      }, Array.from({ length: count }, (_, position) => {
        const distance = wrap(position - index + Math.floor(count / 2)) - Math.floor(count / 2);
        const depth = Math.abs(distance);
        return renderPage(position, {
          "data-page": position,
          "data-front": depth === 0 ? "true" : undefined,
          style: { "--offset": distance, "--depth": depth, "--turn": Math.sign(distance) }
        });
      })),
      h("div", { className: "stack-controls" },
        h("button", { type: "button", "aria-label": words.previous, onClick: () => step(-1) }, "←"),
        h("span", { "aria-live": "polite" }, (index + 1) + " / " + count),
        h("button", { type: "button", "aria-label": words.next, onClick: () => step(1) }, "→")
      )
    );
  }

  function Gallery({ album, words }) {
    const [index, setIndex] = React.useState(0);
    const [turned, setTurned] = React.useState(false);
    const dialog = React.useRef(null);
    function turn(position) {
      setTurned(true);
      setIndex(position);
    }
    const move = step => turn((index + step + album.slots.length) % album.slots.length);
    const open = position => {
      setTurned(false);
      setIndex(position);
      dialog.current.showModal();
    };
    function photo(slot) {
      if (!slot.src) return h("span", { className: "empty-photo" }, words.empty);
      return h(React.Fragment, null,
        h("img", { src: slot.src, alt: slot.alt }),
        slot.caption && h("span", { className: "photo-caption" }, slot.caption)
      );
    }
    return h("div", { className: "album" },
      h("h4", null, album.title),
      h("div", { className: "photo-grid" }, album.slots.map((slot, position) =>
        h("button", { key: position, type: "button", className: "photo-frame",
          "aria-label": slot.caption ? album.title + ": " + slot.caption : album.title + " " + (position + 1),
          onClick: () => open(position)
        }, photo(slot))
      )),
      h("dialog", { ref: dialog, className: "photo-dialog", "aria-label": album.title,
        onKeyDown: event => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
          }
        }
      },
        h("button", { type: "button", className: "photo-close", onClick: () => dialog.current.close(),
          "aria-label": words.close }, "×"),
        h(PhotoStack, {
          count: album.slots.length, index, select: turn, turned, words,
          renderPage: (position, props) => h("li", { ...props, key: position,
            className: "stack-page photo-page", "aria-hidden": position !== index ? "true" : undefined
          }, photo(album.slots[position]))
        })
      )
    );
  }

  function readPhoto(img) {
    if (!img) return null;
    const photo = { src: img.getAttribute("src"), alt: img.alt };
    const slot = img.closest(".album-slot");
      const caption = slot && Array.from(slot.children).find(child => child.classList.contains("photo-caption"));
    if (caption) photo.caption = caption.textContent.trim();
    return photo;
  }

  function readDetail(id) {
    const section = document.getElementById(id);
    const copy = section.cloneNode(true);
    const title = copy.querySelector("h2");
    const heading = title.textContent;
    title.remove();
    const albums = Array.from(copy.querySelectorAll("[data-album]"), album => {
      const data = {
        title: album.querySelector("h3").textContent,
        slots: Array.from(album.querySelectorAll(".album-slot"), slot => readPhoto(slot.querySelector("img")) || {})
      };
      album.remove();
      return data;
    });
    return { heading, albums, body: copy.innerHTML };
  }

  function Details({ id, close, words }) {
    const detail = readDetail(id);
    const heading = React.useRef(null);
    React.useEffect(() => {
      heading.current.focus({ preventScroll: true });
      const catalog = heading.current.closest(".catalog");
      const top = catalog.getBoundingClientRect().top;
      if (top < 0 || top >= innerHeight * .6) {
        catalog.scrollIntoView({ block: "start", behavior: "instant" });
      }
    }, [id]);
    return h("div", { className: "section-detail" },
      h("div", { className: "reading-heading" },
        h("h3", { ref: heading, tabIndex: -1 }, detail.heading),
        h("a", { className: "reading-back", href: "#site-map", onClick: close }, words.back)
      ),
      h("div", { className: "reading-copy", dangerouslySetInnerHTML: { __html: detail.body } }),
      detail.albums.length > 0 && h("div", { className: "fish-school", "aria-hidden": "true" }, h("span"), h("span"), h("span")),
      detail.albums.map(album => h(Gallery, { key: album.title, album, words }))
    );
  }

  const symbols = ["✧", "≋", "✿", "⚓︎", "↗", "✉"];

  function Library({ libraryLabel, navLabel, mapLabel, entries, introduction, heading, portrait, words }) {
    const [selected, setSelected] = React.useState("");
    const catalogHeading = React.useRef(null);
    const restoreFocus = React.useRef(false);
    React.useEffect(() => {
      function readHash() {
        const id = location.hash.slice(1);
        setSelected(rooms.includes(id) ? id : "");
      }
      document.body.classList.add("site-enhanced");
      readHash();
      addEventListener("hashchange", readHash);
      return () => removeEventListener("hashchange", readHash);
    }, []);
    React.useEffect(() => {
      if (!selected && restoreFocus.current) {
        catalogHeading.current.focus({ preventScroll: true });
        catalogHeading.current.closest("#site-map").scrollIntoView({ block: "start", behavior: "instant" });
        restoreFocus.current = false;
      }
    }, [selected]);

    function navigate(event) {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const hash = event.currentTarget.hash;
      if (hash === location.hash) return;
      if (hash === "#site-map") restoreFocus.current = true;
      const oldURL = location.href;
      history.pushState(null, "", hash);
      dispatchEvent(new HashChangeEvent("hashchange", { oldURL, newURL: location.href }));
    }

    return h(React.Fragment, null,
      h("div", { className: "profile" },
        h("div", { className: "sea-lines", "aria-hidden": "true" },
          h("span"), h("span"), h("span"),
          h("div", { className: "water-ripples" }),
          h("div", { className: "ocean-shark" })
        ),
        h("h1", { id: "h-home" }, heading),
        h("div", { className: "hero-intro-compact" },
          h("div", { className: "portrait-frame" },
            portrait ? h("img", portrait) : h("span", { "aria-hidden": "true" }, "E")
          ),
          h("div", { className: "hero-copy" },
            h("p", { className: "hero-lead" }, introduction),
            h("a", { className: "map-link hero-map", href: "#site-map", onClick: navigate }, mapLabel || navLabel)
          )
        ),
        h(Ship)
      ),
      h("div", { className: "shore" },
        h("div", { className: "hero-intro", id: "about-elza" },
          h("div", { className: "intro-layout" },
            h("div", { className: "portrait-frame" },
              portrait ? h("img", portrait) : h("span", { "aria-hidden": "true" }, "E")
            ),
            h("div", { className: "intro-copy" },
              h("p", { className: "lead" }, introduction),
              h("a", { className: "map-link", href: "#site-map" }, navLabel, h("span", { "aria-hidden": "true" }, "↓"))
            )
          )
        ),
        h("div", { className: "catalog-layout", id: "site-map" },
          h("div", { className: "catalog" },
            h("div", { className: "ocean-mermaid", "aria-hidden": "true" },
              h("span", { className: "mermaid-hair" }),
              h("span", { className: "mermaid-head" }),
              h("span", { className: "mermaid-torso" }),
              h("span", { className: "mermaid-tail" })
            ),
            h("h2", { id: "h-library", ref: catalogHeading, tabIndex: -1, hidden: Boolean(selected) }, libraryLabel),
            selected ? h(Details, { key: selected, id: selected, close: navigate, words }) :
              h("nav", { className: "section-nav", "aria-label": navLabel },
                h("div", { className: "map-drawing", "aria-hidden": "true" },
                  h("span", { className: "sea-route" },
                    Array.from({ length: 44 }, (_, step) =>
                      h("i", { key: step, style: { "--distance": (step / 43 * 100) + "%" } })
                    )
                  ),
                  h("span", { className: "map-compass" }),
                  h("span", { className: "map-ship" }),
                  h("span", { className: "chart-waves" }, "≋")
                ),
                h("ul", { className: "rooms" }, rooms.map((id, index) =>
                  h("li", { key: id, className: "room r" + (index + 1) },
                    h("a", { href: "#" + id, onClick: navigate, "aria-labelledby": "link-" + id, "aria-describedby": "summary-" + id },
                      h("span", { className: "map-marker", "aria-hidden": "true" }, symbols[index]),
                      h("span", { className: "label", id: "link-" + id }, entries[index].label),
                      h("span", { className: "summary", id: "summary-" + id }, entries[index].summary)
                    )
                  )
                ))
              )
          )
        )
      )
    );
  }

  function start(ReactDOM) {
    const header = document.getElementById("react-header");
    const home = document.getElementById("home");

    // Use the published HTML as the shared source of localized copy.
    ReactDOM.hydrateRoot(header, h(Header, {
      lang: document.documentElement.lang,
      atRoot: header.dataset.root === "true",
      languageLabel: header.querySelector("nav").getAttribute("aria-label")
    }));
    ReactDOM.hydrateRoot(home, h(Library, {
      words: document.getElementById("interests").dataset,
      libraryLabel: home.querySelector("h2").textContent,
      navLabel: home.querySelector(".section-nav").getAttribute("aria-label"),
      mapLabel: document.getElementById("interests").dataset.openMap,
      entries: Array.from(home.querySelectorAll(".room"), room => ({
        label: room.querySelector(".label").textContent,
        summary: room.querySelector(".summary").textContent
      })),
      heading: home.querySelector("h1").textContent,
      portrait: readPhoto(home.querySelector(".portrait-frame img")),
      introduction: home.querySelector(".lead").textContent
    }));
  }

  return { Header, Library, start };
});
