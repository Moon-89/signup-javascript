// // // Basic page styling
// // document.body.style.margin = "0";
// // document.body.style.height = "100vh";
// // document.body.style.display = "flex";
// // document.body.style.justifyContent = "center";
// // document.body.style.alignItems = "center";
// // document.body.style.background = "linear-gradient(to right, #f8cdda, #f192daff, #58b0dfff, #80ee76ff, #eee674ff)";
// // document.body.style.fontFamily = "Arial, sans-serif";

// // // Container
// // const container = document.createElement("div");
// // container.style.background = "rgba(255, 253, 253, 0)";
// // container.style.padding = "30px";
// // container.style.borderRadius = "10px";
// // container.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";
// // container.style.width = "300px";
// // container.style.border = "2px solid rgba(157, 215, 230, 0.32)";
// // container.style.backdropFilter = "blur(20px)";
// // document.body.appendChild(container);

// // // Title
// // const title = document.createElement("h2");
// // title.textContent = "Signup Form";
// // title.style.textAlign = "center";
// // title.style.marginBottom = "20px";
// // container.appendChild(title);

// // // Fields
// // const fields = [
// //   { label: "First Name", type: "text", id: "first-name" },
// //   { label: "Last Name", type: "text", id: "last-name" },
// //   { label: "Email", type: "email", id: "email" },
// //   { label: "Age", type: "number", id: "age" },
// //   { label: "Password", type: "password", id: "password" }
// // ];

// // fields.forEach(field => {
// //   const label = document.createElement("label");
// //   label.textContent = field.label;
// //   label.style.display = "block";
// //   label.style.marginTop = "15px";

// //   // Special handling for password field
// //   if (field.id === "password") {
// //     const wrapper = document.createElement("div");
// //     wrapper.style.display = "flex";
// //     wrapper.style.alignItems = "center";
// //     wrapper.style.gap = "10px";
// //     wrapper.style.marginTop = "5px";

// //     const input = document.createElement("input");
// //     input.type = field.type;
// //     input.id = field.id;
// //     input.placeholder = "Enter your " + field.label.toLowerCase();
// //     input.style.flex = "1";
// //     input.style.padding = "8px";
// //     input.style.border = "1px solid #ccc";
// //     input.style.borderRadius = "4px";

// //     const toggle = document.createElement("button");
// //     toggle.textContent = "Show";
// //     toggle.type = "button";
// //     toggle.style.padding = "6px 10px";
// //     toggle.style.border = "none";
// //     toggle.style.borderRadius = "4px";
// //     toggle.style.cursor = "pointer";
// //     toggle.style.background = "#ccc";

// //     toggle.onclick = function () {
// //       if (input.type === "password") {
// //         input.type = "text";
// //         toggle.textContent = "Hide";
// //       } else {
// //         input.type = "password";
// //         toggle.textContent = "Show";
// //       }
// //     };

// //     wrapper.appendChild(input);
// //     wrapper.appendChild(toggle);
// //     container.appendChild(label);
// //     container.appendChild(wrapper);

// //     const error = document.createElement("div");
// //     error.id = field.id + "-error";
// //     error.style.color = "red";
// //     error.style.fontSize = "12px";
// //     error.style.marginTop = "4px";
// //     container.appendChild(error);
// //   }

// //   // All other fields
// //   else {
// //     const input = document.createElement("input");
// //     input.type = field.type;
// //     input.id = field.id;
// //     input.placeholder = "Enter your " + field.label.toLowerCase();
// //     input.style.width = "100%";
// //     input.style.padding = "8px";
// //     input.style.marginTop = "5px";
// //     input.style.border = "1px solid #ccc";
// //     input.style.borderRadius = "4px";

// //     const error = document.createElement("div");
// //     error.id = field.id + "-error";
// //     error.style.color = "red";
// //     error.style.fontSize = "12px";
// //     error.style.marginTop = "4px";

// //     container.appendChild(label);
// //     container.appendChild(input);
// //     container.appendChild(error);
// //   }
// // });

// // // Button
// // const button = document.createElement("button");
// // button.textContent = "Sign Up";
// // button.type = "button";
// // button.style.marginTop = "20px";
// // button.style.width = "100%";
// // button.style.padding = "10px";
// // button.style.background = "#007bff";
// // button.style.color = "white";
// // button.style.border = "none";
// // button.style.borderRadius = "4px";
// // button.style.cursor = "pointer";
// // container.appendChild(button);

// // // Success message
// // const success = document.createElement("div");
// // success.style.color = "green";
// // success.style.fontSize = "14px";
// // success.style.marginTop = "15px";
// // success.style.textAlign = "center";
// // container.appendChild(success);

// // // Validation
// // button.onclick = () => {
// //   let valid = true;
// //   success.textContent = "";

// //   fields.forEach(field => {
// //     const input = document.getElementById(field.id);
// //     const error = document.getElementById(field.id + "-error");
// //     const value = input.value.trim();

// //     error.textContent = "";
// //     input.style.border = "1px solid #ccc";

// //     if (!value) {
// //       error.textContent = `${field.label} is required`;
// //       input.style.border = "1px solid red";
// //       valid = false;
// //     } else if (field.id === "email") {
// //       const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// //       if (!emailRegex.test(value)) {
// //         error.textContent = "Enter a valid email";
// //         input.style.border = "1px solid red";
// //         valid = false;
// //       }
// //     } else if (field.id === "password") {
// //       const hasCapital = /[A-Z]/.test(value);
// //       const hasSymbol = /[!@#$%^&*(),.?":{}|<>]/.test(value);
// //       const hasNumber = /[0-9]/.test(value);

// //       if (value.length <= 6) {
// //         error.textContent = "Password must be longer than 6 characters";
// //         input.style.border = "1px solid red";
// //         valid = false;
// //       } else if (!hasCapital || !hasSymbol || !hasNumber) {
// //         error.textContent = "Password must include 1 capital letter, 1 symbol, and 1 number";
// //         input.style.border = "1px solid red";
// //         valid = false;
// //       }
// //     }
// //   });

// //   if (valid) {
// //     success.textContent = "✅ Signup successful!";
// //     button.style.background = "#28a745";
// //   } else {
// //     button.style.background = "#dc3545";
// //   }
// // };



// // Basic page styling
// // Basic page styling
// // Basic page styling
// document.body.style.margin = "0";
// document.body.style.height = "100vh";
// document.body.style.display = "flex";
// document.body.style.justifyContent = "center";
// document.body.style.alignItems = "center";
// document.body.style.background = "linear-gradient(to right, #f8cdda, #f192daff, #58b0dfff, #80ee76ff, #eee674ff)";
// document.body.style.fontFamily = "Arial, sans-serif";

// // Container
// const container = document.createElement("div");
// container.style.background = "rgba(255, 253, 253, 0)";
// container.style.padding = "30px";
// container.style.borderRadius = "10px";
// container.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";
// container.style.width = "300px";
// container.style.border = "2px solid rgba(157, 215, 230, 0.32)";
// container.style.backdropFilter = "blur(20px)";
// document.body.appendChild(container);

// // Title
// const title = document.createElement("h2");
// title.textContent = "Signup Form";
// title.style.textAlign = "center";
// title.style.marginBottom = "20px";
// container.appendChild(title);

// // Fields
// const fields = [
//   { label: "First Name", type: "text", id: "first-name" },
//   { label: "Last Name", type: "text", id: "last-name" },
//   { label: "Email", type: "email", id: "email" },
//   { label: "Age", type: "number", id: "age" },
//   { label: "Password", type: "password", id: "password" }
// ];

// fields.forEach(field => {
//   const label = document.createElement("label");
//   label.textContent = field.label;
//   label.style.display = "block";
//   label.style.marginTop = "15px";
//   container.appendChild(label);

//   // Password field with toggle and strength
//   if (field.id === "password") {
//     const wrapper = document.createElement("div");
//     wrapper.style.display = "flex";
//     wrapper.style.alignItems = "center";
//     wrapper.style.gap = "10px";
//     wrapper.style.marginTop = "5px";

//     const input = document.createElement("input");
//     input.type = "password";
//     input.id = field.id;
//     input.placeholder = "Enter your password";
//     input.style.flex = "1";
//     input.style.padding = "8px";
//     input.style.border = "1px solid #ccc";
//     input.style.borderRadius = "4px";

//     const toggle = document.createElement("button");
//     toggle.innerHTML = "🔒";
//     toggle.type = "button";
//     toggle.style.padding = "6px 10px";
//     toggle.style.border = "none";
//     toggle.style.borderRadius = "4px";
//     toggle.style.cursor = "pointer";
//     toggle.style.background = "#ccc";

//     toggle.onclick = function () {
//       if (input.type === "password") {
//         input.type = "text";
//         toggle.innerHTML = "🔓";
//       } else {
//         input.type = "password";
//         toggle.innerHTML = "🔒";
//       }
//     };

//     wrapper.appendChild(input);
//     wrapper.appendChild(toggle);
//     container.appendChild(wrapper);

//     const error = document.createElement("div");
//     error.id = field.id + "-error";
//     error.style.color = "red";
//     error.style.fontSize = "12px";
//     error.style.marginTop = "4px";
//     container.appendChild(error);

//     const strengthLabel = document.createElement("div");
//     strengthLabel.id = "password-strength-label";
//     strengthLabel.style.fontSize = "12px";
//     strengthLabel.style.marginTop = "4px";
//     strengthLabel.style.fontWeight = "bold";
//     container.appendChild(strengthLabel);

//     // Refined strength logic
//     input.oninput = function () {
//       const val = input.value;
//       const hasLower = /[a-z]/.test(val);
//       const hasUpper = /[A-Z]/.test(val);
//       const hasNumber = /[0-9]/.test(val);
//       const hasSymbol = /[!@#$%^&*(),.?":{}|<>]/.test(val);
//       const length = val.length;

//       if (length <= 6 || /^[a-zA-Z]+$/.test(val) || /^[0-9]+$/.test(val)) {
//         strengthLabel.textContent = "Weak Password";
//         strengthLabel.style.color = "red";
//       } else if (
//         (hasUpper && hasLower && length > 6 && (hasNumber || hasSymbol)) ||
//         (hasUpper && hasNumber && length > 6) ||
//         (hasLower && hasSymbol && length > 6)
//       ) {
//         strengthLabel.textContent = "Medium Password";
//         strengthLabel.style.color = "orange";
//       } else if (hasUpper && hasLower && hasNumber && hasSymbol && length >= 8) {
//         strengthLabel.textContent = "Strong Password";
//         strengthLabel.style.color = "green";
//       } else {
//         strengthLabel.textContent = "";
//       }
//     };
//   }

//   // All other fields
//   else {
//     const input = document.createElement("input");
//     input.type = field.type;
//     input.id = field.id;
//     input.placeholder = "Enter your " + field.label.toLowerCase();
//     input.style.width = "100%";
//     input.style.padding = "8px";
//     input.style.marginTop = "5px";
//     input.style.border = "1px solid #ccc";
//     input.style.borderRadius = "4px";

//     const error = document.createElement("div");
//     error.id = field.id + "-error";
//     error.style.color = "red";
//     error.style.fontSize = "12px";
//     error.style.marginTop = "4px";

//     container.appendChild(input);
//     container.appendChild(error);
//   }
// });

// // Button
// const button = document.createElement("button");
// button.textContent = "Sign Up";
// button.type = "button";
// button.style.marginTop = "20px";
// button.style.width = "100%";
// button.style.padding = "10px";
// button.style.background = "#007bff";
// button.style.color = "white";
// button.style.border = "none";
// button.style.borderRadius = "4px";
// button.style.cursor = "pointer";
// container.appendChild(button);

// // Success message
// const success = document.createElement("div");
// success.style.color = "green";
// success.style.fontSize = "14px";
// success.style.marginTop = "15px";
// success.style.textAlign = "center";
// container.appendChild(success);

// // Validation
// button.onclick = () => {
//   let valid = true;
//   success.textContent = "";

//   fields.forEach(field => {
//     const input = document.getElementById(field.id);
//     const error = document.getElementById(field.id + "-error");
//     const value = input.value.trim();

//     error.textContent = "";
//     input.style.border = "1px solid #ccc";

//     if (!value) {
//       error.textContent = `${field.label} is required`;
//       input.style.border = "1px solid red";
//       valid = false;
//     } else if (field.id === "email") {
//       const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//       if (!emailRegex.test(value)) {
//         error.textContent = "Enter a valid email";
//         input.style.border = "1px solid red";
//         valid = false;
//       }
//     } else if (field.id === "password") {
//       const hasCapital = /[A-Z]/.test(value);
//       const hasSymbol = /[!@#$%^&*(),.?":{}|<>]/.test(value);
//       const hasNumber = /[0-9]/.test(value);

//       if (value.length <= 6) {
//         error.textContent = "Password must be longer than 6 characters";
//         input.style.border = "1px solid red";
//         valid = false;
//       } else if (!hasCapital || !hasSymbol || !hasNumber) {
//         error.textContent = "Password must include 1 capital letter, 1 symbol, and 1 number";
//         input.style.border = "1px solid red";
//         valid = false;
//       }
//     }
//   });

//   if (valid) {
//     success.textContent = "✅ Signup successful!";
//     button.style.background = "#28a745";
//   } else {
//     button.style.background = "#dc3545";
//   }
// };



// Basic page styling
document.body.style.margin = "0";
document.body.style.height = "100vh";
document.body.style.display = "flex";
document.body.style.justifyContent = "center";
document.body.style.alignItems = "center";
document.body.style.background = "linear-gradient(to right, #f8cdda, #f192daff, #58b0dfff, #80ee76ff, #eee674ff)";
document.body.style.fontFamily = "Arial, sans-serif";

// Container
const container = document.createElement("div");
container.style.background = "rgba(255, 253, 253, 0)";
container.style.padding = "30px";
container.style.borderRadius = "10px";
container.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";
container.style.width = "300px";
container.style.border = "2px solid rgba(157, 215, 230, 0.32)";
container.style.backdropFilter = "blur(20px)";
document.body.appendChild(container);

// Title
const title = document.createElement("h2");
title.textContent = "Signup Form";
title.style.textAlign = "center";
title.style.marginBottom = "20px";
container.appendChild(title);

// Fields
const fields = [
  { label: "First Name", type: "text", id: "first-name" },
  { label: "Last Name", type: "text", id: "last-name" },
  { label: "Email", type: "email", id: "email" },
  { label: "Age", type: "number", id: "age" },
  { label: "Password", type: "password", id: "password" }
];

fields.forEach(field => {
  const label = document.createElement("label");
  label.textContent = field.label;
  label.style.display = "block";
  label.style.marginTop = "15px";
  container.appendChild(label);

  // Password field with toggle and strength
  if (field.id === "password") {
    const wrapper = document.createElement("div");
    wrapper.style.display = "flex";
    wrapper.style.alignItems = "center";
    wrapper.style.gap = "10px";
    wrapper.style.marginTop = "5px";

    const input = document.createElement("input");
    input.type = "password";
    input.id = field.id;
    input.placeholder = "Enter your password";
    input.style.flex = "1";
    input.style.padding = "8px";
    input.style.border = "1px solid #ccc";
    input.style.borderRadius = "4px";

    const toggle = document.createElement("button");
    toggle.innerHTML = "🔒";
    toggle.type = "button";
    toggle.style.padding = "6px 10px";
    toggle.style.border = "none";
    toggle.style.borderRadius = "4px";
    toggle.style.cursor = "pointer";
    toggle.style.background = "#ccc";

    toggle.onclick = function () {
      if (input.type === "password") {
        input.type = "text";
        toggle.innerHTML = "🔓";
      } else {
        input.type = "password";
        toggle.innerHTML = "🔒";
      }
    };

    wrapper.appendChild(input);
    wrapper.appendChild(toggle);
    container.appendChild(wrapper);

    const error = document.createElement("div");
    error.id = field.id + "-error";
    error.style.color = "red";
    error.style.fontSize = "12px";
    error.style.marginTop = "4px";
    container.appendChild(error);

    const strengthLabel = document.createElement("div");
    strengthLabel.id = "password-strength-label";
    strengthLabel.style.fontSize = "12px";
    strengthLabel.style.marginTop = "4px";
    strengthLabel.style.fontWeight = "bold";
    container.appendChild(strengthLabel);

    input.oninput = function () {
      const val = input.value;
      const hasCapital = /[A-Z]/.test(val);
      const hasSymbol = /[!@#$%^&*(),.?":{}|<>]/.test(val);
      const hasNumber = /[0-9]/.test(val);

      let score = 0;
      if (val.length > 6) score++;
      if (hasCapital) score++;
      if (hasSymbol) score++;
      if (hasNumber) score++;
    };
  }

  // All other fields
  else {
    const input = document.createElement("input");
    input.type = field.type;
    input.id = field.id;
    input.placeholder = "Enter your " + field.label.toLowerCase();
    input.style.width = "100%";
    input.style.padding = "8px";
    input.style.marginTop = "5px";
    input.style.border = "1px solid #ccc";
    input.style.borderRadius = "4px";

    const error = document.createElement("div");
    error.id = field.id + "-error";
    error.style.color = "red";
    error.style.fontSize = "12px";
    error.style.marginTop = "4px";

    container.appendChild(input);
    container.appendChild(error);
  }
});

// Button
const button = document.createElement("button");
button.textContent = "Sign Up";
button.type = "button";
button.style.marginTop = "20px";
button.style.width = "100%";
button.style.padding = "10px";
button.style.background = "#007bff";
button.style.color = "white";
button.style.border = "none";
button.style.borderRadius = "4px";
button.style.cursor = "pointer";
container.appendChild(button);

// Success message
const success = document.createElement("div");
success.style.color = "green";
success.style.fontSize = "14px";
success.style.marginTop = "15px";
success.style.textAlign = "center";
container.appendChild(success);

// Validation
button.onclick = () => {
  let valid = true;
  success.textContent = "";

  fields.forEach(field => {
    const input = document.getElementById(field.id);
    const error = document.getElementById(field.id + "-error");
    const value = input.value.trim();

    error.textContent = "";
    input.style.border = "1px solid #ccc";

    if (!value) {
      error.textContent = `${field.label} is required`;
      input.style.border = "1px solid red";
      valid = false;
    } else if (field.id === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        error.textContent = "Enter a valid email";
        input.style.border = "1px solid red";
        valid = false;
      }
    } else if (field.id === "password") {
      const hasCapital = /[A-Z]/.test(value);
      const hasSymbol = /[!@#$%^&*(),.?":{}|<>]/.test(value);
      const hasNumber = /[0-9]/.test(value);

      if (value.length <= 6) {
        error.textContent = "Password must be longer than 6 characters";
        input.style.border = "1px solid red";
        valid = false;
      } else if (!hasCapital || !hasSymbol || !hasNumber) {
        error.textContent = "Password must include 1 capital letter, 1 symbol, and 1 number";
        input.style.border = "1px solid red";
        valid = false;
      }
    }
  });


  if (valid) {
    success.textContent = "✅ Signup successful!";
    button.style.background = "#28a745";
  } else {
    button.style.background = "#dc3545";
  }
};

// Allow Enter key to trigger signup
document.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    button.click(); // trigger signup button
  }
});
