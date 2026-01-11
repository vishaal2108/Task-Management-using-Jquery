$(document).ready(function(){
    // we gonna add some tasks 
    $("#addTask").click(function(){
       var task = $("#taskInput").val();
       if(task){
        $("#taskList").append('<li><span class="taskText">'+task+'</span><span class="editTask">Edit</span><span class="removeButton">Delete</span></li>');
        $("#taskInput").val("")
       }
    })

    //Highlight and blur our input field
    $("#taskInput").focus(function(){
        $(this).addClass("highlight");
        $(this).blur(function(){
            $(this).removeClass("highlight")
        })
    })

    // marking our tasks as completed
    $("#taskList").on("click", ".taskText", function(){
        $(this).toggleClass("completed");
    })

    // remove the task by clicking Remove text
      $("#taskList").on("click", ".removeButton", function(){
        $(this).parent().remove();
    })


    // editing our tasks
     $("#taskList").on("click", ".editTask", function(){
       var $taskText =  $(this).siblings('.taskText');
       var currentText = $taskText.text();
       var newText = prompt("edit task:", currentText);
       if(newText){
        $taskText.text(newText);
       }
    })







})