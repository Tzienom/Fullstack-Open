# New Note Diagram

```mermaid
sequenceDiagram
    participant browser
     participant server

     Note left of the browser: User enters text in form and clicks the Save button

     browser->>server: POST https://studies.cs.helsinki.fi/exampleapp/new_note
     activate server

     Note right of the server: The code on the server executes and adds the new_note to data.json
     server-->>browser: HTTP 302 Redirect to /notes
     deactivate server

     browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/notes
     activate server
     server-->>browser: HTML document
     deactivate server

     browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/main.css
     activate server
     server-->>browser: the css file
     deactivate server

     browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/main.js
     activate server
     server-->>browser: the JavaScript file
     deactivate server

     Note right of browser: The browser starts executing the JavaScript code that fetches the JSON from the server

     browser-->>server: GET https://studies.cs.helsinki.fi/exampleapp/data.json
     activate server
     server-->>browser: [{ "content": "new_note", "date": "04-03-2026"}, ...]
     deactivate server

     Note right of browser: The browser renders the notes list with the newly added new_note

```
