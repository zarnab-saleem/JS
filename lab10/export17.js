export function addbook()
{
      let book = prompt("enter book info :");
      return book;
}

export function displaybook(book)
{
         if (book !== " ")
         {
                 console.log(book , "this book is avaiable .")
         }
}

export function removebook(book)
{
        if (book !== " ")
         {

                 book = 0;
                 console.log("this book is not avaiable .")
         }
}