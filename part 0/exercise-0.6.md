# New Note in Single Page App Diagram

```mermaid
sequenceDiagram
    participant browser
    participant server

    Note left of the browser: User enters text in form and clicks the Save button

    Note right of browser: JavaScript handles the click and adds newly created note to the local list

    browser->>server: POST https://studies.cs.helsinki.fi/exampleapp/new_note_spa
    activate server

    Note right of server: Server saves the newly created note to data.json
    server-->>browser:  201 Created
    deactivate server
```
