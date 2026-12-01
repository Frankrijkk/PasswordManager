# Solution

> Spoilers for the Password Manager CTF challenge.

**Goal:** log in as the admin and read the flag stored in the admin's vault.

## Intended path

1. **Reconnaissance:** `robots.txt` disallows the unlisted route `/#/about-me`.
2. **Information disclosure:** the About Me page reveals the developer's nickname. That is the admin username, `67base64andgekonlover`.
3. **Registration:** the player creates an account and notices base64 strings in URLs and requests. These decode to their own username.
4. **Endpoint testing:** the player replaces their base64 username with the admin's in different requests.
5. **Broken access control (IDOR):** `POST /profile/{user}/change_password` checks the token against the username in the request **body**. It changes the password of the user named in the **URL**. Putting the admin's base64 username in the URL sets a new admin password.
6. **Account takeover:** the player logs in as the admin with that password. The flag is listed as one of the vault entries.

## Alternative path: source code disclosure (path traversal)

- The About Me page hints at the backend layout (`src/server.py`, an uploads folder) and mentions a "source code download" bug.
- Profile pictures are stored at `uploads/<username>` with no sanitisation. Registering a user named e.g. `../src/server.py` and downloading the profile picture returns that file.
- With the source code, the player can work out the IDOR above. This route takes longer.
