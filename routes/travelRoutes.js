const express=require('express');
const router=express.Router()
router.use(express.json());
router.use(express.urlencoded({extended:true}))
const morgan=require('morgan');
router.use(morgan('dev'));
let posts = [
  {
    id: 1,
    title: "Backwaters of Kerala: A Houseboat Diary",
    content: "Drifting through Alleppey's canals at sunrise, with fresh appam and stew on board.",
    author: "Anita",
    destination: "Kerala, India",
    tags: ["backwaters", "houseboat", "india"],
  
  },
  {
    id: 2,
    title: "Three Days in Kyoto",
    content: "Temples, matcha and quiet streets in Gion. Here is how to plan a short trip.",
    author: "Ravi",
    destination: "Kyoto, Japan",
    tags: ["japan", "temples", "citytrip"],
    
  },
];


// ---------- Routes ----------

// GET all posts, with search via query parameters

//   GET /api/posts?tag=japan&author=ravi

router.get('/api/posts',(req,res)=>{
    res.send(posts);
}
);

// GET one post
router.get('/api/posts/:id',(req,res)=>{
const id=req.params.id;
const result=posts.find(u=>u.id==id);
res.send(result);
});

// POST create a post
router.post('/api/posts',(req,res)=>{
    const addedData=req.body;
    console.log(addedData);
    posts.push(addedData);
    res.send("Data added successfully");
})


// PUT update a post
router .put('/api/posts/:id',(req,res)=>{
    const ind=req.params.id;
    const data_update=req.body;
    const index=posts.findIndex(u=>u.id==ind);
    if(index!==-1){
        posts.splice(index,1,data_update);
        res.send(posts);
    }
        else{
            res.status(404).send("Data not found");
        }

    }
);

// DELETE a post
router.delete('/api/posts/:id',(req,res)=>{
    const ind=req.params.id;
    const index=posts.findIndex(u=>u.id==ind);
    if(index!==-1){
        posts.splice(index,1 );
        res.send(posts);
    }
    else{
        res.status(404).send("Data not found");
    }
});
module.exports=router;
