
// CURD --> Opertaions

const express=require("express");
const app=express();
const path=require("path");
const {v4:uuidv4}=require('uuid');
uuidv4(); // ⇨ '9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d'
const methodOverride = require('method-override');

const port=8080;

app.use(methodOverride('_method'));
app.use(express.urlencoded({extended:true}));
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));

let posts=[{
    id:uuidv4(),
    username:"Code With Kirana",
    content:"I Love Coding",
},
{
     id:uuidv4(),
    username:"Kirana S Doddmani",
    content:"Dont Belive in Luck I Work Hard My self",
},
{
     id:uuidv4(),
    username:"Indra Kumar",
    content:"I Belive in My Work And I Belive MY Self",
},
];

// Main Page (Quora Posts)
app.get("/posts",(req,res)=>{
res.render("index.ejs",{posts});
// console.log(posts);
});

// Create And New Route
app.get("/posts/new",(req,res)=>{
res.render("new.ejs");
});

app.post("/posts",(req,res)=>{
let{username,content}=req.body;
let id=uuidv4();
posts.push({id,username,content});
res.redirect("/posts");
});


// Show Ur Route
app.get("/posts/:id",(req,res)=>{
    let { id }=req.params;  
    // console.log(id);                                          
       let post=posts.find((p)=>id===p.id);
//   console.log(post);
res.render("show.ejs",{post});
});



// Update Route and Edit Route --> PATCH                                                                                //   show route internal work
 app.patch("/posts/:id",(req,res)=>{
let {id}=req.params;
let NewContent=req.body.content;
let post=posts.find((p)=>id===p.id);
post.content=NewContent;
// console.log(post);
// res.send("Server Working Well");
res.redirect("/posts");
 }) ;                                                                             //  for (let i = 0; i < posts.length; i++) {
                                                                                //    let p = posts[i];   // 🔥 THIS is how p gets value
// Edit Route
                                                                               //      if (id === p.id) {
 app.get("/posts/:id/edit",(req,res)=>{                                                  //        return p;
    let {id}=req.params;
    let  post=posts.find((p)=>id===p.id);
    res.render("edit.ejs",{post});
});                                                                         
                                                                               
       
// Delete or Destroy Route
app.delete("/posts/:id",(req,res)=>{
let {id}=req.params;
posts=posts.filter((p)=>id!==p.id);
res.redirect("/posts");
 }) ;                                                             
 

app.listen(port,()=>{
    console.log(`app listening port${port}`);
});