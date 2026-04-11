const mic = document.querySelector(".mic");

navigator.mediaDevices
  .getUserMedia({ audio: true })
  .then((stream) => {
    const audioContext = new AudioContext();
    const analyser = audioContext.createAnalyser();
    const microphone = audioContext.createMediaStreamSource(stream);

    microphone.connect(analyser);
    analyser.fftSize = 256;

    const dataArray = new Uint8Array(analyser.frequencyBinCount);

    function animate() {
      analyser.getByteFrequencyData(dataArray);

      // media volumului
      let sum = dataArray.reduce((a, b) => a + b, 0);
      let volume = sum / dataArray.length;

      // scalează cercul în funcție de volum
      let scale = 1 + volume / 200;

      mic.style.transform = `translate(-50%, -50%) scale(${scale})`;

      requestAnimationFrame(animate);
    }

    animate();
  })
  .catch((err) => {
    console.log("Microfon blocat:", err);
  });
