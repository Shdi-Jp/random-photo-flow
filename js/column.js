let isResizing = false;
let previousWidth = window.innerWidth;
let currentMode =
  window.innerWidth <= 1025
    ? 'mobile'
    : 'desktop';

document.addEventListener('DOMContentLoaded', () => {

  const columns =
    document.querySelectorAll('.column');

  const columnContainer =
    document.querySelector('.column__container');


  const imageList = [
    `./images/slide-1.webp`,
    `./images/slide-2.webp`,
    `./images/slide-3.webp`,
    `./images/slide-4.webp`,
    `./images/slide-5.webp`,
    `./images/slide-6.webp`,
    `./images/slide-7.webp`,
    `./images/slide-8.webp`,
    `./images/slide-9.webp`,
    `./images/slide-10.webp`,
    `./images/slide-11.webp`,
    `./images/slide-12.webp`,
    `./images/slide-13.webp`,
    `./images/slide-14.webp`
  ];

  function shuffle(array) {

    const copied = [...array];

    for (
      let i = copied.length - 1;
      i > 0;
      i--
    ) {

      const j =
        Math.floor(
          Math.random() * (i + 1)
        );

      [copied[i], copied[j]] =
        [copied[j], copied[i]];
    }

    return copied;
  }

  function assignRandomImages() {

    const shuffled =
      shuffle(imageList);

    columns.forEach(
      (col, index) => {

        const image =
          shuffled[
            index %
            shuffled.length
          ];

        col.style.backgroundImage =
          `url("${image}")`;
      }
    );
  }

  function adjustColumns(
    changeImages = false
  ) {

    const containerWidth =
      window.innerWidth;

    const columnCount = 15;
    const minWidth = 96;
    const maxWidth = 256;

    let totalWidth = 0;

    columns.forEach(col => {
      col.style.opacity = 0;
    });


    if (changeImages) {
      assignRandomImages();
    }

    if (containerWidth <= 1025) {

      const columnWidth =
        containerWidth /
        columnCount;

      columns.forEach(col => {

        col.style.width =
          `${columnWidth}px`;

        const aspectRatio =
          3 / 16;

        const calculatedHeight =
          columnWidth /
          aspectRatio;

        col.style.backgroundSize =
          `100% ${calculatedHeight}px`;

        const initialPosition =
          Math.random() *
          (
            calculatedHeight - 100
          );

        col.style.setProperty(
          '--initial-position',
          `${initialPosition}px`
        );

        col.style.setProperty(
          '--end-position',
          `${initialPosition - calculatedHeight}px`
        );

        const randomDuration =
          10 +
          Math.random() * 25;

        col.style.animation =
          `scrollBackground ${randomDuration}s linear infinite`;
      });

    }

    else {

      columns.forEach(col => {

        let randomWidth =
          Math.random() *
          (
            containerWidth /
            columnCount
          ) + 64;

        randomWidth =
          Math.max(
            minWidth,
            Math.min(
              randomWidth,
              maxWidth
            )
          );

        totalWidth +=
          randomWidth;

        col.style.width =
          `${randomWidth}px`;
      });

      const scaleFactor =
        containerWidth /
        totalWidth;

      totalWidth = 0;

      columns.forEach(col => {

        let newWidth =
          col.offsetWidth *
          scaleFactor;

        newWidth =
          Math.max(
            minWidth,
            Math.min(
              newWidth,
              maxWidth
            )
          );

        totalWidth +=
          newWidth;

        col.style.width =
          `${newWidth}px`;

        const aspectRatio =
          3 / 16;

        const calculatedHeight =
          newWidth /
          aspectRatio;

        col.style.backgroundSize =
          `100% ${calculatedHeight}px`;

        const initialPosition =
          Math.random() *
          (
            calculatedHeight - 100
          );

        col.style.setProperty(
          '--initial-position',
          `${initialPosition}px`
        );

        col.style.setProperty(
          '--end-position',
          `${initialPosition - calculatedHeight}px`
        );

        const randomDuration =
          10 +
          Math.random() * 25;

        col.style.animation =
          `scrollBackground ${randomDuration}s linear infinite`;
      });
    }

    columns.forEach(col => {

      col.style.transition = 'none';

      col.style.opacity = 0;

    });

    columnContainer.offsetHeight;

    requestAnimationFrame(() => {

      columns.forEach((col, index) => {

        col.style.transition =

          `opacity .45s ease ${index * 0.025}s`;

        col.style.opacity = 1;

      });

    });
  }

  adjustColumns(true);

  window.addEventListener(
    'resize',
    () => {

      const currentWidth =
        window.innerWidth;

      if (
        currentWidth ===
        previousWidth
      ) return;

      previousWidth =
        currentWidth;

      clearTimeout(
        isResizing
      );

      isResizing =
        setTimeout(() => {

          const newMode =
            currentWidth <=
            1025
              ? 'mobile'
              : 'desktop';

          const shouldChangeImages =
            currentMode !==
            newMode;

          currentMode =
            newMode;

          adjustColumns(
            shouldChangeImages
          );

        }, 150);
    }
  );
});
