const camera = document.querySelector('#camera');

navigator.mediaDevices.getUserMedia({ video: true })
    .then(stream => {
        camera.srcObject = stream;
    })

    .catch(error => {
        console.error('Error accessing camera')
    }
);
    

const audio = document.querySelector('#audio');

navigator.mediaDevices.getUserMedia({ audio: true })
    .then(stream => {
        audio.srcObject = stream;
    })

    .catch(error => {
        console.error('Error accessing camera')
    }
    )