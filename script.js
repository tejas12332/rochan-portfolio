    const gallery = document.getElementById("videoGallery");

    videoIds.forEach((id, i) => {
      const tile = document.createElement("div");
      tile.className = "video-tile";
      tile.style.transitionDelay = `${(i % 3) * 60}ms`;
      tile.innerHTML = `<iframe src="https://drive.google.com/file/d/${id}/preview" loading="lazy" allow="autoplay; fullscreen" allowfullscreen title="Portfolio video"></iframe>`;
      gallery.appendChild(tile);
    });
