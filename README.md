# Random card generator and Simple Blackjack
This project is a small card game made in JavaScript, HTML, and Bootstrap, with two modes of use: generating individual cards or playing Blackjack.
---
## Important details
- All content and interaction are created using JavaScript.
- There is no predefined HTML code for the cards or buttons, only the `<head>` with Bootstrap for styles and classes is included.
- This means that the entire page structure (card container, buttons, points area) is generated dynamically when the script is loaded.
---
## Main features
### 1. Generate cards
- An initial card is generated when the page loads.
- “GENERATE AGAIN” button: replaces the current card with a random one.
- “GENERATE MORE CARDS” button: adds additional cards to the container without deleting the previous ones.
- This mode is independent of Blackjack: it is only used to play with individual cards.
### 2. Play Blackjack
- “PLAY BLACKJACK” button:
- Restarts the game (deletes previous cards).
- Generates an initial card.
- Calculates and displays the player's points.
- Activates “playing” mode.
- When you are playing Blackjack:
- The “GENERATE MORE CARDS” button automatically updates your points.
- The ‘STAND’ button appears to end the hand.
- When you press “STAND,” the game calculates your final score, generates the house score, and shows whether you have won or lost.
### 3. Changing the appearance
- “CHANGE BACKGROUND” button:
- Changes the background color of the page.
- Cycles through several predefined Bootstrap colors
---
## How to use the project
1. Open the `index.html` file in a browser.
2. Use the buttons as you wish:
- REGENERATE: to replace the current card.
- GENERATE MORE CARDS: to add more cards.
- If you are playing Blackjack, the points will be updated automatically.
- PLAY BLACKJACK: to start a game of Blackjack and activate stand mode.
   
- STAND: only appears when you are playing Blackjack; calculates the final result.
 - CHANGE BACKDROP: changes the background of the page.
3. To restart the Blackjack game, press *“PLAY BLACKJACK” again.
---
## Notes
- Aces are always worth 1 point for simplicity.
- The house score is random between 17 and 21.
- The STAND button does not multiply even if you restart the game; it only appears once.
- The code distinguishes whether you are playing or not, so that the flow of points and the stand button are only activated in Blackjack mode.
---