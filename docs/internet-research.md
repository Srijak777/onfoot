# Internet : Reasearch Findings

Name: Srijak
Date: 2nd December 2026

## 1. Browsers
A browser is the app we use to open websites. When i open my ONFOOT page, the browser reads index.html, sees that it needs the CSS files, loads them, and then shows the page. When my CSS files were in the wrong place, my page showed up with no styling. I fixed it by changing the links in my HTML files to point to assets/css.

## 2. DNS
DNS is like a phonebook for the internet. Computers use numbers (IP addresses), but people use names like github.com, so DNS changes the name into the number. I ran nslookup github.com in my terminal and it gave the IP address 20.247.166.64. This shows DNS turning the name github.com into a number the computer can connect to. The first address it showed was the DNS server from my internet provider, which answered my question.

## 3. Hosting
Hosting means keeping website files on a server that is always on, so anyone can open the site. With Live Server only I can see my page, because it runs on my own computer. GitHub Pages is a free hosting service that can show my pages to everyone.

## 4. Domain name
A domain name is the address people type to reach a website, like github.com. Hosting is where the files are stored, and the domain is the name that points to them. You buy a domain once a year, and DNS connects it to the hosting.

## 5. HTTP
HTTP is the set of rules a browser and a server use to talk. The browser sends a request and the server sends back a response. HTTPS is the same thing but secure. A response comes with a status code: 200 means OK, 404 means not found, and 500 means a server error. I saw a 404 once when my CSS files could not be found. I could see it in the browser's Network tab, and it went away after I fixed the path.

## 6. How the internet works
1. I type an address in the browser.
2. DNS finds the IP address of the server.
3. The browser sends an HTTP request to that server.
4. The server finds the files and sends them back.
5. The browser reads the files and shows the page.

## What I learned
I learned that a webpage is made of separate files, and the browser has to find each one. When I moved my CSS into assets/css, my page lost its styling until I fixed the links. A small path mistake can break the whole page.

## Note
I used an AI assistant to help me understand these topics, and I wrote the final document myself.