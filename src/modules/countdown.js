const countdown = (deadline) => {
  const blocks = [...document.querySelectorAll('.countdown')];
  const end = new Date(deadline).getTime();

  if (!blocks.length || !Number.isFinite(end)) return;

  const displays = blocks.map((block) =>
    block.querySelectorAll('.count > span'),
  );

  const render = () => {
    const secondsLeft = Math.max(0, Math.ceil((end - Date.now()) / 1000));

    const values = [
      Math.floor(secondsLeft / 86400),
      Math.floor((secondsLeft % 86400) / 3600),
      Math.floor((secondsLeft % 3600) / 60),
      secondsLeft % 60,
    ];

    displays.forEach((fields) => {
      fields.forEach((field, index) => {
        field.textContent = String(values[index]).padStart(2, '0');
      });
    });

    return secondsLeft;
  };

  if (render() === 0) return;

  const intervalId = setInterval(() => {
    if (render() === 0) clearInterval(intervalId);
  }, 1000);
};

export default countdown;
