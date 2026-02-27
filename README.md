 Documentation

Overview

This project is built using the Next.js 15 App Router architecture. It focuses on a modular, scalable structure where logic is separated into specialized layers to ensure maintainability and ease of debugging.

 ### Live demo: https://chucks-kitchenapp.netlify.app/
 ### title: "Chuks Kitchen – Simple & Fast Online Food Ordering",
 #### description:
    " Order your favorite meals from Chuks Kitchen through our easy-to-use online platform. Register, browse delicious meals, place orders, and track your activity seamlessly with our user-friendly interface. Experience the convenience of online food ordering with Chuks Kitchen today!",
### Tech Stack: Nextjs/Ts, Tailwindcss, FramerMotion, Shadcn

To install dependencies you run the code below
### npm Install

To run the Dev server you run th code below
### npm run dev

No enviroment variable is needed to test run the code

CODE STRUCTURE!!
The components can be found in the component folder eg
### components/home/"components used in the home page"
### components/nav/"components used to style navbar and sidemenu"
### components/payment/"components used in the payments page"
### components/global/"components used in all ui eg. footer, container and buttons "
### components/explore/"components used in the explore page"
### components/signup_in/"components use in the signup and signin page"
### components/welcome/"components use in the welcome page"
### components/cart/"components use in the accounts page"

### components/ui/"components installed from shadcn library"
### components/animation/ "this contains the components use for animating sections, pages and buttons and texts"

All images are located in the public folder with each page having a folder to its name eg
### images used in welcome page is located in public/welcomepage and so on

The lib folder contains utilitie components eg tailwind merger component

STYLING!!
The overall styling is located in globall.css to maintain the *CSS FIRST* logic rather than a json file for code scaleability

certain classes are defined in the globall.css and also the font,color,family are integrated in the global.css file

NAVIGATION
### The landing page of the website is the welcome-page
### The "start your order" button navigates to the explore page
### The "Learn more about us" button navigates to the Home page
### The "signin" button navigates to the sign in page and you you can navigate to the signup page fro the sign in page located in "create your accout section"
### The navigation bar and sidemenu appears on the main pages of the website which include home,Explore,order,Account whilw the footer appear on all pages and it also include links to navigate the website, the sidemenu only appears on mobile devices
###
### The card page is located in the "ACCOUNT nav" as there is no navigation for in the navbar
### the delivery button in the order page navigates to the delivery details page
### The proceed to check out button in the order page navigates to the payment page 


Challenges and solution 
### The challenhe i first off faced in this project was structuring the website layout, i noticed the nav doesnt appear in the welcome,login page but suddenlly appears in the home,explore and so on. So i solved this by learning deeper abouyt the nextjs layout component which allowed me to insert the welcome and login pages to app folder and the create the main folder with it's separate layout component and then seeting the nav there globally for all pages in main folder to access.
