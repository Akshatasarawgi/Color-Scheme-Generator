# Color Scheme Generator

This is a project to practice working with API , URLs and REST, Query Strings.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)


## Overview
Using colorAPI to send request to , and use the data to generate the scheme based on the users input seed color and mode.

Users should be able to:
-Select a seed color, mode and click on get color scheme to recieve a set of 5 hex color values.
-Click on the hex value to copy to the clipboard.

### Screenshot 
<img width="649" height="525" alt="Screenshot 2025-10-26 at 5 27 47 PM" src="https://github.com/user-attachments/assets/bca82cf8-9e08-44d5-9e32-0e8ca5d25bc6" />

### Built with
- Vanilla JavaScript
- Semantic HTML5 markup
- CSS custom properties
- Flexbox

### What I learned

### I learnt how to fetch data from an API using fetch('baseUrl/endpoint?property=value&property=value', {}) format.

```
  fetch(`https://www.thecolorapi.com/scheme?hex=${seedColorWithoutHash}&format=json&mode=${colorSchemeValue}&count=5`,{
    method : "GET"
    }
```

### I learnt how to copy to clipboard using async await
```
async function copyItem(event) {
    const {textContent} = event.target;
    console.log(textContent)
    await navigator.clipboard.writeText(textContent)
    .then(() => {
        alert('Copied!')
    })
    .catch(err => {
        console.log('failed to copy due to :' +err);
    })
}
```
