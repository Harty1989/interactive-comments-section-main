"use strict";

const overlay = document.getElementById("overlay");
let main = document.querySelector("main");
const restCode = `


    <!-- add new comment -->
    <div
      class="new-comment border border-white bg-white rounded-sm m-6 p-4 grid max-sm:grid-rows-[2fr_1fr] max-sm:grid-cols-3 gap-4 sm:grid-cols-10">

      <textarea
        class="border border-grey-50 p-2 w-full resize-none max-sm:row-span-1 max-sm:col-span-3 sm:col-span-8 sm:order-2"
        name="add-new-comment" id="add-comment" placeholder="Add a comment..."></textarea>


      <img class="h-8 max-sm:row-start-2 max-sm:col-start-1 max-sm:col-span-1 sm:col-span-1 sm:order-1"
        src="images/avatars/image-juliusomo.webp" alt="image-juliusomo">
      <button id='send-button'
        class="send-button bg-purple-600 text-white text-xs font-semibold rounded-md max-sm:row-start-2 max-sm:col-start-3 max-sm:col-span-1 sm:col-span-1 sm:order-3 sm:h-8 sm:w-16"
        type="button">SEND</button>

    </div>
    `;

async function loadComments() {
  try {
    const res = await fetch("data.json");
    const data = await res.json();
    const comments = data.comments;
    const main = document.querySelector("main");

    comments.forEach((comment) => {
      // Generate replies HTML if any
      let repliesHTML = "";
      if (comment.replies && comment.replies.length > 0) {
        repliesHTML = `
          <div class="comment-container ml-5 border-l border-gray-300 pl-5">
            ${comment.replies
              .map(
                (reply) => `
              <div class="comment-container mt-4 ml-5">
                <div class="profile-container">
                  <img src="${reply.user.image.webp}" alt="${
                  reply.user.username
                }">
                  <h1 class="profile-name">${reply.user.username}</h1>
                  <h2 class="comment-date">${reply.createdAt}</h2>
                  ${
                    reply.user.username === data.currentUser.username
                      ? ` <h3 class="bg-purple-600 text-gray-50 px-2 h-5 font-semibold">you</h3>
        <h2 class="comment-date"></h2>

        <button
          class="button-delete flex flex-row gap-2 items-center text-red-500 font-semibold ml-auto mr-4 max-sm:hidden" type="button">
          <img class="py-2" src="images/icon-delete.svg" alt="icon-delete">
          Delete
        </button>
        <button class="button-edit flex flex-row gap-2 items-center text-purple-600 font-semibold max-sm:hidden"
          type="button">
          <img class="py-2" src="images/icon-edit.svg" alt="icon-delete">
          Edit
        </button>`
                      : `      <button class="button-replay">
              <img src="images/icon-reply.svg" alt="icon-reply">
              <span>Reply</span>
            </button>`
                  }
                </div>
                <div class="flex flex-row gap-4">
                  <div class="button-score-desktop">
                    <button class="increase-btn">
                      <img src="images/icon-plus.svg" alt="icon-plus">
                    </button>
                    <span class="score">${reply.score}</span>
                    <button class="decrease-btn">
                      <img src="images/icon-minus.svg" alt="icon-minus">
                    </button>
                  </div>
                  <p>
                    <span class="text-blue-600 font-semibold">@${
                      reply.replyingTo
                    }</span>
                    ${reply.content}
                  </p>
                  ${
                    reply.user.username === data.currentUser.username
                      ? `
                    </div>
                        <div class="button-container">

        <div class="button-score">
          <button class="" id="increaseBtn">
            <img src="images/icon-plus.svg" alt="icon-plus">
          </button>
          <span id="score" class="">0</span>
          <button class="" id="decreaseBtn">
            <img src="images/icon-minus.svg" alt="icon-minus">
          </button>
        </div>

        <button
          class="button-delete flex flex-row gap-2 items-center text-red-500 font-semibold ml-auto mr-4 sm:hidden" type="button">
          <img class="h-3" src="images/icon-delete.svg" alt="icon-delete">
          Delete
        </button>

        <button class="button-edit flex flex-row gap-2 items-center text-purple-600 font-semibold sm:hidden"
          type="button">
          <img class="h-3" src="images/icon-edit.svg" alt="icon-delete">
          Edit
        </button>

      </div>
    </div> `
                      : ` </div>       <div class="mobile-btns">
        <div class="button-score-mobile">
          <button class="increase-btn">
            <img src="images/icon-plus.svg" alt="icon-plus">
          </button>
          <span class="score">12</span>
          <button class="decrease-btn">
            <img src="images/icon-minus.svg" alt="icon-minus">
          </button>
        </div>
        <button class="button-replay ml-auto">
          <img src="images/icon-reply.svg" alt="icon-reply">
          <span>Reply</span>
        </button>
      </div> `
                  }
                  
                  
  
      </div>
                
              </div>
            `
              )
              .join("")}
          </div>
        `;
      }

      // Main comment HTML
      const commentHTML = `
        <div class="comment-container mb-6">
          <div class="profile-container">
            <img src="${comment.user.image.webp}" alt="${
        comment.user.username
      }">
            <h1 class="profile-name">${comment.user.username}</h1>
            <h2 class="comment-date">${comment.createdAt}</h2>
            ${
              comment.user.username === data.currentUser.username
                ? `
               <h3 class="bg-purple-600 text-gray-50 px-2 h-5 font-semibold">you</h3>
        <h2 class="comment-date"></h2>

        <button id="button-delete"
          class="flex flex-row gap-2 items-center text-red-500 font-semibold ml-auto mr-4 max-sm:hidden" type="button">
          <img class="py-2" src="images/icon-delete.svg" alt="icon-delete">
          Delete
        </button>
        <button id="button-edit" class="flex flex-row gap-2 items-center text-purple-600 font-semibold max-sm:hidden"
          type="button">
          <img class="py-2" src="images/icon-edit.svg" alt="icon-delete">
          Edit
        </button>
              `
                : ""
            }
            <button class="button-replay">
              <img src="images/icon-reply.svg" alt="icon-reply">
              <span>Reply</span>
            </button>
          </div>

          <div class="flex flex-row gap-4">
            <div class="button-score-desktop">
              <button class="increase-btn">
                <img src="images/icon-plus.svg" alt="icon-plus">
              </button>
              <span class="score">${comment.score}</span>
              <button class="decrease-btn">
                <img src="images/icon-minus.svg" alt="icon-minus">
              </button>
            </div>

            <p>${comment.content}</p>
             </div>
     <div class="mobile-btns">
        <div class="button-score-mobile">
          <button class="increase-btn">
            <img src="images/icon-plus.svg" alt="icon-plus">
          </button>
          <span class="score">12</span>
          <button class="decrease-btn">
            <img src="images/icon-minus.svg" alt="icon-minus">
          </button>
        </div>
        <button class="button-replay ml-auto">
          <img src="images/icon-reply.svg" alt="icon-reply">
          <span>Replay</span>
        </button>
      </div>
          </div>

          <!-- Insert replies under main comment -->
          ${repliesHTML}
        </div>
      `;

      // Add the full comment block under <main>
      main.insertAdjacentHTML("beforeend", commentHTML);
    });
    main.insertAdjacentHTML("beforeend", restCode);
  } catch (error) {
    console.error("Error loading comments:", error);
  }
}

loadComments().then(() => {
  //buttons
  const delButtons = document.querySelectorAll(".button-delete");
  const replayButtons = document.querySelectorAll(".button-replay");
  const increaseButtons = document.querySelectorAll(".increase-btn");
  const decreaseButtons = document.querySelectorAll(".decrease-btn");
  const commentsContainers = document.querySelectorAll(".comment-container");

  async function sendData() {
    const sendButton = document.querySelector(".send-button");
    sendButton.addEventListener("click", async () => {
      try {
        const res = await fetch("data.json");
        const data = await res.json();
        console.log("send"); //send function
        const newCommentText = document.getElementById("add-comment").value;

        let tempDataforHTML = `


<div class="comment-container mt-4">
                <div class="profile-container">
                  <img src="${data.currentUser.image.webp}" alt="${
          data.currentUser.username
        }">
                  <h1 class="profile-name">${data.currentUser.username}</h1>
                  <h2 class="comment-date">now</h2>
 <h3 class="bg-purple-600 text-gray-50 px-2 h-5 font-semibold">you</h3>
        <h2 class="comment-date"></h2>

        <button
          class="button-delete flex flex-row gap-2 items-center text-red-500 font-semibold ml-auto mr-4 max-sm:hidden" type="button">
          <img class="py-2" src="images/icon-delete.svg" alt="icon-delete">
          Delete
        </button>
        <button class="button-edit flex flex-row gap-2 items-center text-purple-600 font-semibold max-sm:hidden"
          type="button">
          <img class="py-2" src="images/icon-edit.svg" alt="icon-delete">
          Edit
        </button> 
                </div>
                <div class="flex flex-row gap-4">
                  <div class="button-score-desktop">
                    <button class="increase-btn">
                      <img src="images/icon-plus.svg" alt="icon-plus">
                    </button>
                    <span class="score">${0}</span>
                    <button class="decrease-btn">
                      <img src="images/icon-minus.svg" alt="icon-minus">
                    </button>
                  </div>
                  <p>
                   ${newCommentText}
                  </p>
                    </div>
                        <div class="button-container">

        <div class="button-score">
          <button class="" id="increaseBtn">
            <img src="images/icon-plus.svg" alt="icon-plus">
          </button>
          <span id="score" class="">0</span>
          <button class="" id="decreaseBtn">
            <img src="images/icon-minus.svg" alt="icon-minus">
          </button>
        </div>

        <button
          class="button-delete flex flex-row gap-2 items-center text-red-500 font-semibold ml-auto mr-4 sm:hidden" type="button">
          <img class="h-3" src="images/icon-delete.svg" alt="icon-delete">
          Delete
        </button>

        <button class="button-edit flex flex-row gap-2 items-center text-purple-600 font-semibold sm:hidden"
          type="button">
          <img class="h-3" src="images/icon-edit.svg" alt="icon-delete">
          Edit
        </button>

      </div>
    </div> 
                    
                  
                  
                  </div>
  
      </div>
                
              </div>
            

`;
        const commentsContainers =
          document.querySelectorAll(".comment-container");
        commentsContainers[commentsContainers.length - 1].insertAdjacentHTML(
          "afterend",
          tempDataforHTML
        );
        //   main.insertAdjacentHTML("afterbegin", tempDataforHTML);
      } catch (error) {
        console.log("Error!", error);
      }
      editData();
      deleteData();
    });
  }
  sendData();

  async function editData() {
    const editButtons = document.querySelectorAll(".button-edit");
    editButtons.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const targetP = e.target
          .closest(".comment-container")
          .querySelector("p");
        const textarea = document.createElement("textarea");
        const text = targetP.textContent;

        const match = text.match(/@\w+/); // find @username
        if (match) {
          const username = match[0]; // "@ramsesmiron"
          const cleaned = text.replace(username, "").trim(); // remove it from the middle
          const newText = `${username} ${cleaned}`; // put it in front
          textarea.value = newText;
        }

        textarea.classList.add("text-left");
        textarea.classList.add("w-full");
        textarea.classList.add("ml-2");
        textarea.classList.add("my-2");
        targetP.replaceWith(textarea);
        textarea.focus();

        textarea.insertAdjacentHTML(
          "afterend",
          `
      <button id="update" class="bg-purple-600 text-white text-xs font-semibold rounded-md h-8 py-2 px-1 mt-4 max-sm:mr-4"
        type="button">UPDATE</button>`
        );

        document.getElementById("update").addEventListener("click", () => {
          const p = document.createElement("p");
          p.textContent = textarea.value;
          textarea.replaceWith(p);
          document.getElementById("update").remove();
        });
      });
    });
  }

  editData();

  async function deleteData() {
    const delButtons = document.querySelectorAll(".button-delete");

    delButtons.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        overlay.classList.remove("hidden");
        document
          .getElementById("SureDeleteNo")
          .addEventListener("click", () => {
            overlay.classList.add("hidden");
          });
        document
          .getElementById("SureDeleteYes")
          .addEventListener("click", () => {
            overlay.classList.add("hidden");
            console.log("delete"); //del function
            let commentsContainer =
              document.querySelectorAll(".comment-container");

            e.target.closest(".comment-container").parentElement.matches("main")
              ? (commentsContainer = e.target.closest(".comment-container"))
              : (commentsContainer =
                  e.target.closest(".comment-container").parentElement);

            commentsContainer.remove();
          });
      });
    });
  }
  deleteData();
  replayButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const newComment = document.querySelector(".new-comment");
      const commentsContainer = e.target.closest(".comment-container");
      newComment.remove();
      commentsContainer.insertAdjacentHTML("afterend", restCode);

      const text = document.getElementById("add-comment");
      const btn = document.getElementById("send-button");

      btn.addEventListener("click", async () => {
        try {
          const res = await fetch("data.json");
          const data = await res.json();

          const tempHTML = `


<div class="comment-container ml-5 border-l border-gray-300 pl-5">
              <div class="comment-container mt-4 ml-5">
                <div class="profile-container">
                  <img src="${data.currentUser.image.webp}" alt="${
            data.currentUser.username
          }">
                  <h1 class="profile-name">${data.currentUser.username}</h1>
                  <h2 class="comment-date">now</h2>
<h3 class="bg-purple-600 text-gray-50 px-2 h-5 font-semibold">you</h3>
        <h2 class="comment-date"></h2>

        <button
          class="button-delete flex flex-row gap-2 items-center text-red-500 font-semibold ml-auto mr-4 max-sm:hidden" type="button">
          <img class="py-2" src="images/icon-delete.svg" alt="icon-delete">
          Delete
        </button>
        <button class="button-edit flex flex-row gap-2 items-center text-purple-600 font-semibold max-sm:hidden"
          type="button">
          <img class="py-2" src="images/icon-edit.svg" alt="icon-delete">
          Edit
        </button>
            </div>
                <div class="flex flex-row gap-4">
                  <div class="button-score-desktop">
                    <button class="increase-btn">
                      <img src="images/icon-plus.svg" alt="icon-plus">
                    </button>
                    <span class="score">${0}</span>
                    <button class="decrease-btn">
                      <img src="images/icon-minus.svg" alt="icon-minus">
                    </button>
                  </div>
                  <p>
                    <span class="text-blue-600 font-semibold">@${
                      commentsContainer.querySelector("h1").textContent
                    }
                     
                    </span>
                    ${text.value}
                  </p>
      
                    </div>
                        <div class="button-container">

        <div class="button-score">
          <button class="" id="increaseBtn">
            <img src="images/icon-plus.svg" alt="icon-plus">
          </button>
          <span id="score" class="">0</span>
          <button class="" id="decreaseBtn">
            <img src="images/icon-minus.svg" alt="icon-minus">
          </button>
        </div>

        <button
          class="button-delete flex flex-row gap-2 items-center text-red-500 font-semibold ml-auto mr-4 sm:hidden" type="button">
          <img class="h-3" src="images/icon-delete.svg" alt="icon-delete">
          Delete
        </button>

        <button class="button-edit flex flex-row gap-2 items-center text-purple-600 font-semibold sm:hidden"
          type="button">
          <img class="h-3" src="images/icon-edit.svg" alt="icon-delete">
          Edit
        </button>

      </div>
    </div> 
                  </div>
  
      </div>
                
              </div>
            `;
          const newComment = document.querySelector(".new-comment");
          newComment.remove();

          commentsContainer.insertAdjacentHTML("afterend", tempHTML);
          main.insertAdjacentHTML("beforeend", restCode);
        } catch (error) {
          console.log("Error", error);
        }
        deleteData();
        editData();
        sendData();
      });
    });
  });

  increaseButtons.forEach((plusBtn) => {
    plusBtn.addEventListener("click", (e) => {
      let score;
      e.target.closest(".button-score-mobile") === null
        ? (score = e.target.closest(".button-score-desktop"))
        : (score = e.target.closest(".button-score-mobile"));

      let num = Number(score.querySelector("span").textContent);
      score.querySelector("span").textContent = num + 1;
      plusBtn.disabled = true;
    });
  });

  decreaseButtons.forEach((minusBtn) => {
    minusBtn.addEventListener("click", (e) => {
      let score;
      e.target.closest(".button-score-mobile") === null
        ? (score = e.target.closest(".button-score-desktop"))
        : (score = e.target.closest(".button-score-mobile"));

      let num = Number(score.querySelector("span").textContent);
      score.querySelector("span").textContent = num - 1;
      minusBtn.disabled = true;
    });
  });
});
