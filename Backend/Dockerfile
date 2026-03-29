FROM python:3
WORKDIR /app

ENV PYTHONDONTWRITEBYTECODE 1
ENV PYTHONUNBUFFERED 1

RUN apt-get update && apt-get install -y \
    gcc \
    libpq-dev\
    && rm -rf /var/lib/apt/lists/*

COPY requirments.txt ./

RUN pip install --upgrade pip && \
    pip install --no-cache-dir --upgrade -r ./requirments.txt

COPY . .
EXPOSE 8000

CMD sh -c "python src/init_script.py && gunicorn -w 4 -k uvicorn.workers.UvicornWorker src.server:app --bind 0.0.0.0:8000"