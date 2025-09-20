const topics = {
  arrays: {
    story: `Arrays are like rows of pigeonholes where each box can hold one item, each labeled with an index starting from zero. Imagine an explorer opening each box to find treasures inside. Arrays let you store multiple values together and access them quickly using indices. They are used in loops, sorting, searching, and even in multi-dimensional structures. Understanding arrays helps in building efficient programs and is the foundation for other data structures.`,
    types: [
      {name:"One-dimensional", explanation:"Single row of elements."},
      {name:"Two-dimensional", explanation:"Array of arrays, like a table."},
      {name:"Multi-dimensional", explanation:"Arrays with more than 2 dimensions, like matrices."}
    ],
    code: {
      javascript: `let arr=[1,2,3,4]; arr.forEach(x=>console.log(x));`,
      python: `arr=[1,2,3,4]\nfor x in arr: print(x)`,
      c: `#include <stdio.h>\nint main(){int a[]={1,2,3,4}; for(int i=0;i<4;i++) printf("%d\\n",a[i]); return 0;}`,
      java: `class Main{public static void main(String[] args){int[] arr={1,2,3,4}; for(int x:arr) System.out.println(x);}}`
    },
    output:"1\n2\n3\n4",
    image:"https://i.imgur.com/aMcf1Py.png"
  },

  recursion: {
    story:`Recursion is like an endless corridor of doors. Imagine an adventurer opening one door and finding another behind it, repeating this until a note says 'Stop here'. This stopping point is the base case. In programming, recursion is when a function calls itself to solve a problem, breaking it into smaller sub-problems. Each recursive call represents one doorway, and unwinding the recursion represents the adventurer returning, closing doors in reverse order.`,
    types: [
      {name:"Direct", explanation:"Function calls itself."},
      {name:"Indirect", explanation:"Function calls another function which calls the first."}
    ],
    code:{
      javascript:"function fact(n){if(n===0)return 1;return n*fact(n-1);} console.log(fact(5));",
      python:"def fact(n): return 1 if n==0 else n*fact(n-1)\nprint(fact(5))",
      c:"#include <stdio.h>\nint fact(int n){if(n==0)return 1; return n*fact(n-1);}\nint main(){printf(\"%d\",fact(5));}",
      java:"class Main{static int fact(int n){if(n==0)return 1; return n*fact(n-1);} public static void main(String[] a){System.out.println(fact(5));}}"
    },
    output:"120",
    image:"https://i.imgur.com/0QjJj0l.png"
  },

  loops: {
    story:`Loops are like merry-go-rounds. Imagine children riding one after another, repeating the same motion until someone stops the ride. In programming, loops allow us to repeat a block of code multiple times. They are used for iterating through arrays, performing repeated calculations, or processing items in a collection.`,
    types:[
      {name:"For", explanation:"Repeats a block specific number of times."},
      {name:"While", explanation:"Repeats while condition is true."},
      {name:"Do-While", explanation:"Runs at least once, then repeats while condition is true."}
    ],
    code:{
      javascript:"for(let i=0;i<3;i++){console.log('Hello',i);}",
      python:"for i in range(3): print('Hello',i)",
      c:"#include <stdio.h>\nint main(){for(int i=0;i<3;i++) printf(\"Hello %d\\n\",i); return 0;}",
      java:"class Main{public static void main(String[] args){for(int i=0;i<3;i++) System.out.println(\"Hello \"+i);}}"
    },
    output:"Hello 0\nHello 1\nHello 2",
    image:"https://i.imgur.com/yxB1BQT.png"
  },

  functions:{
    story:`Functions are like magical machines. You give them input, they process it, and return output. They help organize code, make it reusable, and modular. Functions can take parameters, perform tasks, and return results. They are essential for building scalable programs and avoiding repeated code.`,
    types:[
      {name:"Built-in", explanation:"Predefined by the language."},
      {name:"User-defined", explanation:"Created by the programmer for specific tasks."}
    ],
    code:{
      javascript:"function add(a,b){return a+b;} console.log(add(5,3));",
      python:"def add(a,b): return a+b\nprint(add(5,3))",
      c:"#include <stdio.h>\nint add(int a,int b){return a+b;}\nint main(){printf(\"%d\",add(5,3));}",
      java:"class Main{static int add(int a,int b){return a+b;} public static void main(String[] a){System.out.println(add(5,3));}}"
    },
    output:"8",
    image:"https://i.imgur.com/LXq6W0r.png"
  }
};

// ---------- DOM Elements ----------
const topicInput = document.getElementById('topicInput');
const searchBtn = document.getElementById('searchBtn');
const topicTitle = document.getElementById('topicTitle');
const storyText = document.getElementById('storyText');
const codeExample = document.getElementById('codeExample');
const outputText = document.getElementById('outputText');
const voiceBtn = document.getElementById('voiceBtn');
const illustration = document.getElementById('illustration');
const runBtn = document.getElementById('runBtn');
const bookmarkBtn = document.getElementById('bookmarkBtn');
const shareBtn = document.getElementById('shareBtn');
const languageSelect = document.getElementById('languageSelect');
const bookmarkList = document.getElementById('bookmarkList');
const themeToggle = document.getElementById('themeToggle');

let currentTopic = null;
let bookmarks = JSON.parse(localStorage.getItem('bookmarks'))||[];

// ---------- Functions ----------
function displayTopic(topicKey){
  const topic = topics[topicKey];
  if(!topic) { alert('Topic not found'); return; }
  currentTopic = topicKey;
  topicTitle.textContent = topicKey.charAt(0).toUpperCase()+topicKey.slice(1);
  storyText.textContent = topic.story;
  codeExample.textContent = topic.code[languageSelect.value]||"// No code available";
  outputText.textContent = "";
  voiceBtn.disabled = false;
  illustration.src = topic.image;
  updateBookmarkButton();
}

function runSimulate(){
  if(!currentTopic) return alert('Select a topic first');
  outputText.textContent = topics[currentTopic].output;
}

function speakStory(){
  if(!currentTopic) return;
  const utter = new SpeechSynthesisUtterance(topics[currentTopic].story);
  speechSynthesis.speak(utter);
}

function updateBookmarkButton(){
  bookmarkBtn.textContent = bookmarks.includes(currentTopic)? '★ Bookmarked':'☆ Bookmark';
}

function toggleBookmark(){
  if(!currentTopic) return;
  if(bookmarks.includes(currentTopic)){
    bookmarks = bookmarks.filter(t=>t!==currentTopic);
  }else{
    bookmarks.push(currentTopic);
  }
  localStorage.setItem('bookmarks',JSON.stringify(bookmarks));
  updateBookmarkButton();
  renderBookmarks();
}

function renderBookmarks(){
  bookmarkList.innerHTML="";
  bookmarks.forEach(t=>{
    const li = document.createElement('li');
    li.textContent = t;
    li.onclick = ()=> displayTopic(t);
    bookmarkList.appendChild(li);
  });
}

function shareTopic(){
  if(!currentTopic) return;
  const url = window.location.href + '#'+currentTopic;
  if(navigator.share){
    navigator.share({title:`CodeTales: ${currentTopic}`,url});
  } else {
    navigator.clipboard.writeText(url);
    alert('Link copied to clipboard');
  }
}

// ---------- Event Listeners ----------
searchBtn.addEventListener('click',()=> displayTopic(topicInput.value.toLowerCase()));
voiceBtn.addEventListener('click',speakStory);
runBtn.addEventListener('click',runSimulate);
bookmarkBtn.addEventListener('click',toggleBookmark);
shareBtn.addEventListener('click',shareTopic);
languageSelect.addEventListener('change',()=>{ if(currentTopic) displayTopic(currentTopic); });
themeToggle.addEventListener('click',()=> document.body.classList.toggle('dark-mode'));

// ---------- Init ----------
renderBookmarks();
