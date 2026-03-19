function save()
{
    var user_input=document.getElementById("name_input");
    var age_input=document.getElementById("age_input");
    var selection_value=document.getElementById("selection_value");
    var male_value=document.getElementById("male_value");
    var female_value=document.getElementById("female_value");
    var email_value=document.getElementById("email_value");
    var table=document.getElementById("student-details-store-table");

    if(user_input.value===" " ||age_input.value==="" ||email_value.value===" ")
    {
        alert("Please Fill all details");
        return;
    }
    gender=" ";
    if(male_value.checked)
    {
        gender="Male";
    }
    else if(female_value.checked)
    {
        gender="Female";
    }
    var new_element=document.createElement("tr");
    new_element.innerHTML=
    "<td>"+user_input.value+"</td>"+
    "<td>"+age_input.value+"</td>"+
    "<td>"+gender+"</td>"+
    "<td>"+selection_value.value+"</td>"+
    "<td>"+email_value.value+"</td>"+
    "<td><button onclick='delete_details(event)'>Delete</button></td>";
    table.append(new_element);
}
function delete_details(event)
{
    event.target.parentElement.parentElement.remove();
}