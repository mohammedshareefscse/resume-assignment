# Personal resume and bio-data

Mohammed Shareef S · 1BI25CS416 · Bangalore Institute of Technology

This college assignment presents a resume and bio-data on four interconnected, responsive HTML5 pages hosted on GitHub Pages. CSS3 controls layout and A4 printing. JavaScript and locally bundled jQuery 3.7.1 handle navigation, motion, clipboard feedback and printing. Google Fonts supplies Inter and Font Awesome supplies icons.

## Files

- index.html — introduction, skills and six featured projects
- resume.html — education, technical experience and printable resume
- biodata.html — personal and academic table with declaration
- contact.html — phone, email, copy button and social links
- css/style.css — shared styles and document layouts
- css/responsive.css — small screens and reduced motion
- css/print.css — A4 rules and page breaks
- js/script.js and js/jquery.min.js — interactions and dependency
- assets/images/profile.jpg — initials until replaced
- assets/icons/ms.svg — favicon
- .gitignore and README.md — repository exclusions and instructions

## Preview and print

Open index.html directly or run `python3 -m http.server 8080 --bind 127.0.0.1` from the project folder and visit http://127.0.0.1:8080/. Clipboard access works on localhost or HTTPS. Internet access loads fonts and icons.

Choose Download Resume as PDF on Resume. Select A4 and Save as PDF in the browser dialog. On macOS use PDF → Save as PDF. Disable browser headers and footers. Bio-data uses the same workflow.

## Updates and deployment

Edit the relevant HTML and update repeated details on every page. Replace assets/images/profile.jpg with a centered portrait JPEG and refresh. In biodata.html replace a placeholder and remove hidden from its row only when ready to publish. All committed source is public, including hidden text.

Create an empty GitHub repository named resume-assignment. For a fresh checkout without Git, initialize with `git init -b main` and add the remote with `git remote add origin https://github.com/mohammedshareefscse/resume-assignment.git`. For updates, review git status, stage the edited files with git add, commit with `git commit -m "Update resume"` and run `git push -u origin main`. In Settings → Pages select Deploy from a branch, main and / (root). Save and check all four pages at https://mohammedshareefscse.github.io/resume-assignment/.
