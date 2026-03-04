FROM python:3
WORKDIR=/app
COPY requirments.txt ./

RUN pip install --no-cache-dir --upgrade -r ./requirments.txt

EXPOSE 3001

CMD [ "python","./src/server.py" ]
