password manager app with python flask backend and react js frontend

BEFORE DEPLOYING:
1. CHECK AND CHANGE THE FLAG ENVIRONMENT VARIABLE IN THE docker-compose.yml FILE
2. ALWAYS RUN USING docker-compose up --build to prevent loading corrupt images(it is possible to overwrite libc using an exploit and corrupt the backend image)