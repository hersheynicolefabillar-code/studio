# **App Name**: NEU Library Check-in

## Core Features:

- Google Authentication: Users can log in securely using their Google accounts.
- Email Domain Restriction: Ensure only users with '@neu.edu.ph' email addresses are allowed to sign in.
- Visitor Check-in Form: A user-friendly form to capture 'Purpose of Visit' and 'College' via dropdown selections.
- Visit Data Storage: Store visitor data, including userId, email, purposeOfVisit, college, and timestamp, in the 'visits' Firestore collection.
- Welcome Message Display: Show a 'Welcome to NEU Library!' message upon successful form submission.
- Admin Dashboard: Total Visitors: An administrative view displaying the total number of library visitors recorded.
- Admin Dashboard: Visit Log List: An administrative view listing all recorded visit logs, showing relevant details.

## Style Guidelines:

- Primary color: A deep, dignified academic blue (#24448C) to convey trust and intellectual focus.
- Background color: A very light, desaturated blue-grey (#EFF3F8) to maintain readability and a professional, calm environment.
- Accent color: An energetic, cool aqua blue (#26ACCC) for interactive elements and highlights, providing clear contrast.
- Body and headline font: 'Inter' (sans-serif) for its modern, neutral, and highly legible appearance across all text.
- Use clear and universally recognizable icons, such as a user avatar for profile, a form icon for check-in, and a list icon for logs, in a simple line-art style.
- A clean, functional layout with ample whitespace, guiding the user's attention through authentication, form submission, and administrative data views.
- Subtle, non-distracting animations for form submission feedback, such as a brief success indicator or a transition upon page load for improved user experience.