const FormInput = document.getElementById('container_add_note')
const NoteInput = document.getElementById('txt_add_note')
const notes = document.querySelector('.notes')
let counter = parseInt(localStorage.getItem('counter')) || 0

for(let j = 1; j <= counter; j++ )
{
    let key = `user${j}`
    let value = localStorage.getItem(key)

    if(value)
    {
        addNoteToDOM(key,value)
        
        const isChecked = localStorage.getItem(`user${j}_checked`) === 'true';
        const container = notes.querySelector(`[data-key="user${j}"]`);
        const checkbox = container.querySelector('.checkbox');
        checkbox.checked = isChecked;
    }
}
 //to load existing notes from local storage to DOM 
FormInput.addEventListener('submit',function(event){
    event.preventDefault()
    ++counter
   
    localStorage.setItem('counter',counter)
   let key=`user${counter}`
   let value= NoteInput.value
   localStorage.setItem(key,value)
   addNoteToDOM(key,value)
   NoteInput.value =''
});

notes.addEventListener('click', function(event){
    if(event.target.classList.contains('btn_delete'))
    {
        const container = event.target.parentElement
        let key = container.getAttribute('data-key')
        localStorage.removeItem(key)
        container.remove()
    }
     console.log("button clicked") 
})

notes.addEventListener('change', function(event){    //only applies to checkbox
    if(event.target.classList.contains('checkbox'))
    {
        const container = event.target.parentElement
        let key = container.getAttribute('data-key')
        localStorage.setItem(`${key}_checked`,event.target.checked)
    }
     console.log("Checkbox clicked")
})
function addNoteToDOM(key, noteName) {
    notes.insertAdjacentHTML('beforeend', `
            <div class="container_new_note" data-key="${key}">
            <input class="checkbox" type="checkbox">  

            <div class="note_name_display">${noteName}</div>

            <button class="btn_delete">Delete</button>
            </div>

            
    `);
}
