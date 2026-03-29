INTENDED SOLUTOIN FOR THE CTF TASK:

1 user sees robots.txt
2 user sees the unlisted #/about-me endpoint
3 user reads the about me from which he knows the name of the admin account
4 user makes an account 
5 user sees weird base64 symbols in urls and requests and decodes the to see his username
6 user tests different endpoints with the admin account base64 encoded 
7 user gets a positive response when changing the url of the change password requests
8 user logs in to the admin account with the password he set
9 user sees the flag as one of the passwords and submits it

POSSIBLE FORKS/HINT LOCATIONS:
a) DOWNLOADING SOURCE CODE 
1 Hints towards source code downloading in about-me (server.py filename and backend structure)
2 user can make accounts with the names ../src/<file>, for example ../src/server.py to download source code file from backend when downloading the profile picture
3 User sees how the app work and can reverse engineer the solution (much more time)

b)
1 user logs into admins e mail account (XD) and sees a hint in one of the e mails to check the requests
2 the password is a concatanation of a very popular login and password for the Virtual machines on pjatk - no hints towards it, a cool easter egg if someone finds it

