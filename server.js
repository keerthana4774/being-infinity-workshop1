const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

app.use(express.static("frontend"));
console.log("Iam in server.js");
app.use(express.json());

const users = [
    {
        "id":1,
        "name":"John Deo",
        "image":"john.png",
        "gender":"Male"

    },
    {
        "id":2,
        "name":"Jane Deo",
        "image":"jane.png",
        "gender":"Female"

    }
]
var newId = 3;
app.get("/api/users",function(req,res){
    if(users.length 
        == 0){
        res.status(200).json(users)({
            "message":"0 users found"
        })
    }
    res.status(200).json(users);

});
function findIndex(id){
    for(var i=0 ;i<users.length;i++){
        if(users[i].id == id){
            return i;
        }
    }
    return -1;
}
// IMPORTANT: Place this BEFORE app.get("/api/users/:id", ...)
app.get("/api/users/randomUser", function(req, res) {
    if (users.length === 0) {
        return res.status(404).json({
            "message": "No users available"
        });
    }

    var index = Math.floor(Math.random() * users.length);

    return res.status(200).json(users[index]);
});

app.get("/api/users/:id", function(req,res){
    var id = Number(req.params.id);
    var index=findIndex(id);
    if (index == -1){
        res.status(400).json({"message" : " User not found"});
    }
    res.status(200).json(users[index]);
})
app.post("/api/users",function(req,res){
    if(!req.body.name)
    {
        res.status(400).json({"message":"name is required"})
    }
    if(!req.body.gender)
    {
        res.status(400).json({"message":"gender is required"})
    }
    if(!req.body.image)
    {
        res.status(400).json({"message":"image is required"})
    }
    const newUser={
        "id":newId++,
        "name":req.body.name,
        "gender":req.body.gender,
        "image":req.body.image
    }
    users.push(newUser);
    return res.status(201).json({
        "message":"User Created Successfully",
        newUser
    })
});
app.patch("/api/users/:id",function(req,res){
    var id = Number(req.params.id);
    var index = findIndex(id);
    if (index == -1){
        return res.status(404).json({
            "message":"User not found"
        });
    }
    if(req.body.name){
        users[index].name = req.body.name;
    }
    if(req.body.gender){
        users[index].gender = req.body.gender;
    }
    if(req.body.image){
        users[index].image = req.body.image;
    }
    return res.status(200).json({
        "message":"user updated succesfully",
        "Updated users": users[index]
    });

});
app.delete("/api/users/:id",function(req,res){
    var id = Number(req.params.id);
    var index = findIndex(id);
    if (index == -1){
        return res.status(404).json({
            "message":"User not found"
        });
    }
    var deletedUser = users.splice(index, id);

    return res.status(200).json({
        "message": "User deleted successfully",
        "Deleted user": deletedUser[0]
    });

});

app.listen(port, function () {
   
 console.log("server is running on port: http://localhost:" + port)
});