const initDetails = () => {
  document.querySelectorAll("details").forEach((details) => {
    if (details.dataset.detailsBound) {
      return;
    }

    const summary = details.querySelector(":scope > summary");

    if (!summary) {
      return;
    }

    details.dataset.detailsBound = "true";

    let contents: HTMLElement | null = details.querySelector<HTMLElement>(
      ":scope > .details-contents",
    );

    if (!contents) {
      contents = details.querySelector<HTMLElement>(
        ":scope > .favorite-real-contents",
      );
    }

    if (!contents) {
      contents = document.createElement("div");
      contents.className = "details-contents";

      while (summary.nextSibling) {
        contents.append(summary.nextSibling);
      }

      details.append(contents);
    }

    const target: HTMLElement = contents;

    const finishAnimation = (callback: () => void) => {
      let finished = false;
      const finish = () => {
        if (finished) {
          return;
        }

        finished = true;
        target.removeEventListener("transitionend", finish);
        callback();
      };

      target.addEventListener("transitionend", finish, { once: true });
      setTimeout(finish, 500);
    };

    summary.addEventListener("click", (event) => {
      event.preventDefault();

      if (details.dataset.animating) {
        return;
      }

      details.dataset.animating = "true";

      if (!details.open) {
        details.open = true;
        target.style.height = "0px";

        const height = target.scrollHeight;

        target.getBoundingClientRect();
        target.style.height = `${height}px`;

        finishAnimation(() => {
          target.style.height = "auto";
          delete details.dataset.animating;
        });

        return;
      }

      target.style.height = `${target.scrollHeight}px`;
      target.getBoundingClientRect();
      target.style.height = "0px";

      finishAnimation(() => {
        details.open = false;
        delete details.dataset.animating;
      });
    });
  });
};

document.addEventListener("astro:page-load", initDetails);
