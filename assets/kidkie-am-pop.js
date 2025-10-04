/*!
 * Plugin Name: Kidkie Admin Menu Pop
 * Plugin URI: https://github.com/Kidkie/Kidkie-Admin-Menu-Pop
 * Description: Plugin built for developers for handling visibility of Admin Bar and Edit-link when logged in.
 * Version: 1.1
 * Author: Martin Ekelund
 * Author URI: https://github.com/Kidkie/
 * License: Released under the MIT license
 */

const adminBarIdElement = document.getElementById("wpadminbar");
const editButtonElement = document.getElementsByClassName("edit-link");
const htmlElement = document.querySelector("html");

htmlElement.classList.add("kidkie-ampop");

const setSession = (value) => {
  if (typeof Storage === "undefined") {
    // Fallback for browsers that don't support sessionStorage
    return undefined;
  }
  sessionStorage.setItem("ampop", value);
};

const getSession = () => {
  if (typeof Storage === "undefined") {
    // Fallback for browsers that don't support sessionStorage
    return undefined;
  }
  return sessionStorage.getItem("ampop");
};

if (adminBarIdElement) {
  adminBarIdElement.insertAdjacentHTML(
    "beforeend",
    '<div class="kidkie-ampop-trigger"><button><span class="sr-only">Toggle WP Adminbar Visibility</span></button></div>'
  );
  const trigger = document.querySelector(".kidkie-ampop-trigger");
  trigger.addEventListener("click", () => {
    if (getSession() && Number(getSession())) {
      setSession(0);
      adminBarIdElement.classList.remove("ampop-active");
    } else {
      setSession(1);
      adminBarIdElement.classList.add("ampop-active");
    }
  });
  if (Number(getSession())) {
    adminBarIdElement.classList.add("ampop-active");
  }
}
