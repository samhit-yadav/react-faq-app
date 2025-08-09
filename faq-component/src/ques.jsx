import React from 'react';

const questions = [
  {
    ques: "What is React?",
    ans: (
      <>
        <p>React is a JavaScript library for building user interfaces. It allows developers to create large web applications that can change data without reloading the page. Also known as React.js or ReactJS, it is an open-source library developed and maintained by Meta (formerly Facebook).</p>

        <p><strong>Component-Based Architecture</strong></p>
        <p>React promotes building user interfaces using reusable, self-contained components. These components are like independent building blocks that manage their own state and can be combined to create complex interfaces.</p>

        <p><strong>Declarative Programming</strong></p>
        <p>React uses a declarative approach. This means you describe what the UI should look like for a given state, and React handles the updates efficiently to match that description.</p>

        <p><strong>Virtual DOM</strong></p>
        <p>Instead of directly manipulating the browser's Document Object Model (DOM), React uses a Virtual DOM. This is a lightweight copy of the real DOM in memory. When a component's state changes, React first updates the Virtual DOM, then efficiently calculates the differences (a process called "diffing"). It then only updates the necessary parts of the actual browser DOM (a process called "reconciliation"), which leads to significant performance improvements.</p>
      </>
    ),
  },
  {
    ques: "What is a component?",
    ans: "A component is a reusable piece of UI that can be used in different parts of an application. It's the core building block of a React application."
  },
  {
    ques: "What are props?",
    ans: "Props, short for properties, are used to pass data from a parent component to a child component. They are read-only and help make components dynamic and reusable."
  },
  {
    ques: "What is state in React?",
    ans: "State is a built-in object that allows components to create and manage their own data. Unlike props, state is mutable and can be changed to trigger a re-render of the component."
  },
  {
    ques: "What is the difference between state and props?",
    ans: "State is data managed and changed from within a component, while props are data passed into a component from its parent. Props are immutable, but state is mutable."
  },
  {
    ques: "What is JSX?",
    ans: "JSX (JavaScript XML) is a syntax extension for JavaScript that allows you to write HTML-like code within JavaScript files. It's not required for React, but it simplifies writing component structures."
  },
  {
    ques: "What are Hooks in React?",
    ans: "Hooks are functions that let you 'hook into' React state and lifecycle features from function components. They do not work inside class components. Examples include `useState`, `useEffect`, and `useContext`."
  },
  {
    ques: "What is the purpose of the useState Hook?",
    ans: "The `useState` hook allows you to add state to functional components. It returns a pair of values: the current state and a function to update it."
  },
  {
    ques: "What is the purpose of the useEffect Hook?",
    ans: "The `useEffect` hook allows you to perform side effects in functional components. This includes things like fetching data, directly updating the DOM, and setting up subscriptions."
  },
  {
    ques: "What is the purpose of the useContext Hook?",
    ans: "The `useContext` hook allows you to access context values in functional components without needing to pass props down through every level of the component tree. This helps avoid 'prop drilling'."
  },
  {
    ques: "What is a React Fragment?",
    ans: "A React Fragment is a feature that allows you to return multiple elements from a component's render method without introducing an extra `div` to the DOM. This helps keep your HTML structure clean and flat."
  },
  {
    ques: "Why do we need keys in a list?",
    ans: "Keys help React identify which items in a list have changed, been added, or been removed. They provide a stable identity to each element in the list, improving performance and preventing bugs when a list is re-rendered."
  },
  {
    ques: "What is a Virtual DOM?",
    ans: "The Virtual DOM is a lightweight copy of the actual browser DOM. React uses it to improve performance by first updating the Virtual DOM, then efficiently calculating the differences and only updating the necessary parts of the real DOM."
  },
  {
    ques: "How do you handle routing in a React application?",
    ans: "Routing is typically handled by external libraries like React Router. It allows you to create different pages or views for your application and navigate between them without a full page reload."
  },
  {
    ques: "What is a controlled component?",
    ans: "In a controlled component, form data is handled by the component's state. The state is the 'single source of truth' for the input's value, and React controls all updates to that value."
  },
  {
    ques: "What is an uncontrolled component?",
    ans: "An uncontrolled component is where form data is handled by the DOM itself. You can get the value from an input using a React ref, but React doesn't directly manage its value in state."
  },
  {
    ques: "What are popular state management libraries for React?",
    ans: "While React's built-in state and Context API are powerful, for complex applications, developers often use state management libraries like Redux, Zustand, or MobX to manage global application state."
  },
  {
    ques: "How can you optimize a React app's performance?",
    ans: "Performance can be optimized using techniques like lazy loading components with `React.lazy` and `Suspense`, using the `React.memo` HOC to prevent unnecessary re-renders, and implementing code-splitting to reduce bundle size."
  },
  {
    ques: "What is the purpose of a custom Hook?",
    ans: "A custom Hook is a JavaScript function whose name starts with 'use'. It allows you to reuse stateful logic across multiple components, such as data fetching, without sharing the state itself."
  }
];

export default questions;
