// ============================================================
// 📚 BookNest - Online Book Reading App
// ============================================================

// Import two hooks from React:
// useEffect -> run code at specific times (e.g., every 4 seconds)
// useState  -> store data that can change (changing it re-renders UI)
import { useEffect, useState } from "react";

// ------------------------------------------------------------
// 📖 BOOKS LIST (all books stored here)
// Each book has 4 fields: title, author, category, image URL
// ------------------------------------------------------------
const books = [
  // Fiction (20 books)
  { title: "The Midnight Library", author: "Matt Haig", category: "Fiction", image: "https://covers.openlibrary.org/b/isbn/9780525559474-L.jpg" },
  { title: "1984", author: "George Orwell", category: "Fiction", image: "https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg" },
  { title: "The Alchemist", author: "Paulo Coelho", category: "Fiction", image: "https://covers.openlibrary.org/b/isbn/9780062315007-L.jpg" },
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald", category: "Fiction", image: "https://covers.openlibrary.org/b/isbn/9780743273565-L.jpg" },
  { title: "To Kill a Mockingbird", author: "Harper Lee", category: "Fiction", image: "https://covers.openlibrary.org/b/isbn/9780061120084-L.jpg" },
  { title: "The Catcher in the Rye", author: "J.D. Salinger", category: "Fiction", image: "https://covers.openlibrary.org/b/isbn/9780316769488-L.jpg" },
  { title: "Lord of the Flies", author: "William Golding", category: "Fiction", image: "https://covers.openlibrary.org/b/isbn/9780399501487-L.jpg" },
  { title: "Animal Farm", author: "George Orwell", category: "Fiction", image: "https://covers.openlibrary.org/b/isbn/9780452284241-L.jpg" },
  { title: "Brave New World", author: "Aldous Huxley", category: "Fiction", image: "https://covers.openlibrary.org/b/isbn/9780060850524-L.jpg" },
  { title: "Fahrenheit 451", author: "Ray Bradbury", category: "Fiction", image: "https://covers.openlibrary.org/b/isbn/9781451673319-L.jpg" },
  { title: "The Kite Runner", author: "Khaled Hosseini", category: "Fiction", image: "https://covers.openlibrary.org/b/isbn/9781594631931-L.jpg" },
  { title: "Life of Pi", author: "Yann Martel", category: "Fiction", image: "https://covers.openlibrary.org/b/isbn/9780156027328-L.jpg" },
  { title: "The Road", author: "Cormac McCarthy", category: "Fiction", image: "https://covers.openlibrary.org/b/isbn/9780307387899-L.jpg" },
  { title: "One Hundred Years of Solitude", author: "Gabriel Garcia Marquez", category: "Fiction", image: "https://covers.openlibrary.org/b/isbn/9780060883287-L.jpg" },
  { title: "The Old Man and the Sea", author: "Ernest Hemingway", category: "Fiction", image: "https://covers.openlibrary.org/b/isbn/9780684801223-L.jpg" },
  { title: "Of Mice and Men", author: "John Steinbeck", category: "Fiction", image: "https://covers.openlibrary.org/b/isbn/9780140177398-L.jpg" },
  { title: "The Bell Jar", author: "Sylvia Plath", category: "Fiction", image: "https://covers.openlibrary.org/b/isbn/9780060837020-L.jpg" },
  { title: "Slaughterhouse-Five", author: "Kurt Vonnegut", category: "Fiction", image: "https://covers.openlibrary.org/b/isbn/9780385333849-L.jpg" },
  { title: "The Grapes of Wrath", author: "John Steinbeck", category: "Fiction", image: "https://covers.openlibrary.org/b/isbn/9780143039433-L.jpg" },
  { title: "A Thousand Splendid Suns", author: "Khaled Hosseini", category: "Fiction", image: "https://covers.openlibrary.org/b/isbn/9781594483851-L.jpg" },

  // Romance (20 books)
  { title: "The Seven Husbands of Evelyn Hugo", author: "Taylor Jenkins Reid", category: "Romance", image: "https://covers.openlibrary.org/b/isbn/9781501161933-L.jpg" },
  { title: "Pride and Prejudice", author: "Jane Austen", category: "Romance", image: "https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg" },
  { title: "Eleanor & Park", author: "Rainbow Rowell", category: "Romance", image: "https://covers.openlibrary.org/b/isbn/9781250012579-L.jpg" },
  { title: "Jane Eyre", author: "Charlotte Bronte", category: "Romance", image: "https://covers.openlibrary.org/b/isbn/9780141441146-L.jpg" },
  { title: "Wuthering Heights", author: "Emily Bronte", category: "Romance", image: "https://covers.openlibrary.org/b/isbn/9780141439556-L.jpg" },
  { title: "Sense and Sensibility", author: "Jane Austen", category: "Romance", image: "https://covers.openlibrary.org/b/isbn/9780141439662-L.jpg" },
  { title: "Outlander", author: "Diana Gabaldon", category: "Romance", image: "https://covers.openlibrary.org/b/isbn/9780440212560-L.jpg" },
  { title: "The Notebook", author: "Nicholas Sparks", category: "Romance", image: "https://covers.openlibrary.org/b/isbn/9780446605236-L.jpg" },
  { title: "The Fault in Our Stars", author: "John Green", category: "Romance", image: "https://covers.openlibrary.org/b/isbn/9780142424179-L.jpg" },
  { title: "Red, White & Royal Blue", author: "Casey McQuiston", category: "Romance", image: "https://covers.openlibrary.org/b/isbn/9781250316776-L.jpg" },
  { title: "The Hating Game", author: "Sally Thorne", category: "Romance", image: "https://covers.openlibrary.org/b/isbn/9780062439598-L.jpg" },
  { title: "People We Meet on Vacation", author: "Emily Henry", category: "Romance", image: "https://covers.openlibrary.org/b/isbn/9781984806758-L.jpg" },
  { title: "Beach Read", author: "Emily Henry", category: "Romance", image: "https://covers.openlibrary.org/b/isbn/9781984806734-L.jpg" },
  { title: "It Ends with Us", author: "Colleen Hoover", category: "Romance", image: "https://covers.openlibrary.org/b/isbn/9781501110368-L.jpg" },
  { title: "Emma", author: "Jane Austen", category: "Romance", image: "https://covers.openlibrary.org/b/isbn/9780141439587-L.jpg" },
  { title: "Anna Karenina", author: "Leo Tolstoy", category: "Romance", image: "https://covers.openlibrary.org/b/isbn/9780143035008-L.jpg" },
  { title: "The Time Traveler's Wife", author: "Audrey Niffenegger", category: "Romance", image: "https://covers.openlibrary.org/b/isbn/9780156029438-L.jpg" },
  { title: "The Rosie Project", author: "Graeme Simsion", category: "Romance", image: "https://covers.openlibrary.org/b/isbn/9781476729084-L.jpg" },
  { title: "Crazy Rich Asians", author: "Kevin Kwan", category: "Romance", image: "https://covers.openlibrary.org/b/isbn/9780345803788-L.jpg" },
  { title: "The Love Hypothesis", author: "Ali Hazelwood", category: "Romance", image: "https://covers.openlibrary.org/b/isbn/9780593336823-L.jpg" },

  // Thriller (20 books)
  { title: "The Silent Patient", author: "Alex Michaelides", category: "Thriller", image: "https://covers.openlibrary.org/b/isbn/9781250301697-L.jpg" },
  { title: "Gone Girl", author: "Gillian Flynn", category: "Thriller", image: "https://covers.openlibrary.org/b/isbn/9780307588371-L.jpg" },
  { title: "The Girl with the Dragon Tattoo", author: "Stieg Larsson", category: "Thriller", image: "https://covers.openlibrary.org/b/isbn/9780307454546-L.jpg" },
  { title: "The Da Vinci Code", author: "Dan Brown", category: "Thriller", image: "https://covers.openlibrary.org/b/isbn/9780307474278-L.jpg" },
  { title: "Angels & Demons", author: "Dan Brown", category: "Thriller", image: "https://covers.openlibrary.org/b/isbn/9780743493468-L.jpg" },
  { title: "The Shining", author: "Stephen King", category: "Thriller", image: "https://covers.openlibrary.org/b/isbn/9780307743657-L.jpg" },
  { title: "Misery", author: "Stephen King", category: "Thriller", image: "https://covers.openlibrary.org/b/isbn/9781501143106-L.jpg" },
  { title: "Sharp Objects", author: "Gillian Flynn", category: "Thriller", image: "https://covers.openlibrary.org/b/isbn/9780307341556-L.jpg" },
  { title: "Dark Places", author: "Gillian Flynn", category: "Thriller", image: "https://covers.openlibrary.org/b/isbn/9780307341570-L.jpg" },
  { title: "The Woman in the Window", author: "A.J. Finn", category: "Thriller", image: "https://covers.openlibrary.org/b/isbn/9780062678416-L.jpg" },
  { title: "The Girl on the Train", author: "Paula Hawkins", category: "Thriller", image: "https://covers.openlibrary.org/b/isbn/9781594634024-L.jpg" },
  { title: "In the Woods", author: "Tana French", category: "Thriller", image: "https://covers.openlibrary.org/b/isbn/9780143113492-L.jpg" },
  { title: "The Couple Next Door", author: "Shari Lapena", category: "Thriller", image: "https://covers.openlibrary.org/b/isbn/9780735221086-L.jpg" },
  { title: "Behind Closed Doors", author: "B.A. Paris", category: "Thriller", image: "https://covers.openlibrary.org/b/isbn/9781250121004-L.jpg" },
  { title: "Big Little Lies", author: "Liane Moriarty", category: "Thriller", image: "https://covers.openlibrary.org/b/isbn/9780399587191-L.jpg" },
  { title: "The Husband's Secret", author: "Liane Moriarty", category: "Thriller", image: "https://covers.openlibrary.org/b/isbn/9780425267721-L.jpg" },
  { title: "The Chain", author: "Adrian McKinty", category: "Thriller", image: "https://covers.openlibrary.org/b/isbn/9780316531269-L.jpg" },
  { title: "The Guest List", author: "Lucy Foley", category: "Thriller", image: "https://covers.openlibrary.org/b/isbn/9780062868930-L.jpg" },
  { title: "The Last Thing He Told Me", author: "Laura Dave", category: "Thriller", image: "https://covers.openlibrary.org/b/isbn/9781501171345-L.jpg" },
  { title: "Verity", author: "Colleen Hoover", category: "Thriller", image: "https://covers.openlibrary.org/b/isbn/9781791392796-L.jpg" },

  // Mystery (20 books)
  { title: "And Then There Were None", author: "Agatha Christie", category: "Mystery", image: "https://covers.openlibrary.org/b/isbn/9780062073488-L.jpg" },
  { title: "Murder on the Orient Express", author: "Agatha Christie", category: "Mystery", image: "https://covers.openlibrary.org/b/isbn/9780062693662-L.jpg" },
  { title: "The Moonstone", author: "Wilkie Collins", category: "Mystery", image: "https://covers.openlibrary.org/b/isbn/9780140434088-L.jpg" },
  { title: "The Woman in White", author: "Wilkie Collins", category: "Mystery", image: "https://covers.openlibrary.org/b/isbn/9780141439617-L.jpg" },
  { title: "The Big Sleep", author: "Raymond Chandler", category: "Mystery", image: "https://covers.openlibrary.org/b/isbn/9780394758282-L.jpg" },
  { title: "The Maltese Falcon", author: "Dashiell Hammett", category: "Mystery", image: "https://covers.openlibrary.org/b/isbn/9780679722649-L.jpg" },
  { title: "The Hound of the Baskervilles", author: "Arthur Conan Doyle", category: "Mystery", image: "https://covers.openlibrary.org/b/isbn/9780140437867-L.jpg" },
  { title: "The Murder of Roger Ackroyd", author: "Agatha Christie", category: "Mystery", image: "https://covers.openlibrary.org/b/isbn/9780062073563-L.jpg" },
  { title: "In Cold Blood", author: "Truman Capote", category: "Mystery", image: "https://covers.openlibrary.org/b/isbn/9780679745587-L.jpg" },
  { title: "The Alienist", author: "Caleb Carr", category: "Mystery", image: "https://covers.openlibrary.org/b/isbn/9780812976144-L.jpg" },
  { title: "The No. 1 Ladies' Detective Agency", author: "Alexander McCall Smith", category: "Mystery", image: "https://covers.openlibrary.org/b/isbn/9781400034772-L.jpg" },
  { title: "The Cuckoo's Calling", author: "Robert Galbraith", category: "Mystery", image: "https://covers.openlibrary.org/b/isbn/9780316206846-L.jpg" },
  { title: "The Thursday Murder Club", author: "Richard Osman", category: "Mystery", image: "https://covers.openlibrary.org/b/isbn/9781984880987-L.jpg" },
  { title: "Magpie Murders", author: "Anthony Horowitz", category: "Mystery", image: "https://covers.openlibrary.org/b/isbn/9780062645227-L.jpg" },
  { title: "Still Life", author: "Louise Penny", category: "Mystery", image: "https://covers.openlibrary.org/b/isbn/9780312541538-L.jpg" },
  { title: "A Great Deliverance", author: "Elizabeth George", category: "Mystery", image: "https://covers.openlibrary.org/b/isbn/9780553385427-L.jpg" },
  { title: "The Sweetness at the Bottom of the Pie", author: "Alan Bradley", category: "Mystery", image: "https://covers.openlibrary.org/b/isbn/9780385343497-L.jpg" },
  { title: "The Westing Game", author: "Ellen Raskin", category: "Mystery", image: "https://covers.openlibrary.org/b/isbn/9780142401200-L.jpg" },
  { title: "The Shadow of the Wind", author: "Carlos Ruiz Zafon", category: "Mystery", image: "https://covers.openlibrary.org/b/isbn/9780143034902-L.jpg" },
  { title: "The Thirteenth Tale", author: "Diane Setterfield", category: "Mystery", image: "https://covers.openlibrary.org/b/isbn/9780743298032-L.jpg" },

  // Science (20 books)
  { title: "Project Hail Mary", author: "Andy Weir", category: "Science", image: "https://covers.openlibrary.org/b/isbn/9780593135204-L.jpg" },
  { title: "Dune", author: "Frank Herbert", category: "Science", image: "https://covers.openlibrary.org/b/isbn/9780441172719-L.jpg" },
  { title: "A Brief History of Time", author: "Stephen Hawking", category: "Science", image: "https://covers.openlibrary.org/b/isbn/9780553380163-L.jpg" },
  { title: "Cosmos", author: "Carl Sagan", category: "Science", image: "https://covers.openlibrary.org/b/isbn/9780345539434-L.jpg" },
  { title: "The Selfish Gene", author: "Richard Dawkins", category: "Science", image: "https://covers.openlibrary.org/b/isbn/9780198788607-L.jpg" },
  { title: "The Origin of Species", author: "Charles Darwin", category: "Science", image: "https://covers.openlibrary.org/b/isbn/9780451529060-L.jpg" },
  { title: "Sapiens", author: "Yuval Noah Harari", category: "Science", image: "https://covers.openlibrary.org/b/isbn/9780062316097-L.jpg" },
  { title: "Astrophysics for People in a Hurry", author: "Neil deGrasse Tyson", category: "Science", image: "https://covers.openlibrary.org/b/isbn/9780393609394-L.jpg" },
  { title: "The Gene", author: "Siddhartha Mukherjee", category: "Science", image: "https://covers.openlibrary.org/b/isbn/9781476733524-L.jpg" },
  { title: "The Sixth Extinction", author: "Elizabeth Kolbert", category: "Science", image: "https://covers.openlibrary.org/b/isbn/9781250062185-L.jpg" },
  { title: "Silent Spring", author: "Rachel Carson", category: "Science", image: "https://covers.openlibrary.org/b/isbn/9780618249060-L.jpg" },
  { title: "The Immortal Life of Henrietta Lacks", author: "Rebecca Skloot", category: "Science", image: "https://covers.openlibrary.org/b/isbn/9781400052189-L.jpg" },
  { title: "Thinking, Fast and Slow", author: "Daniel Kahneman", category: "Science", image: "https://covers.openlibrary.org/b/isbn/9780374533557-L.jpg" },
  { title: "The Code Breaker", author: "Walter Isaacson", category: "Science", image: "https://covers.openlibrary.org/b/isbn/9781982115852-L.jpg" },
  { title: "The Body", author: "Bill Bryson", category: "Science", image: "https://covers.openlibrary.org/b/isbn/9780385539302-L.jpg" },
  { title: "Pale Blue Dot", author: "Carl Sagan", category: "Science", image: "https://covers.openlibrary.org/b/isbn/9780345376596-L.jpg" },
  { title: "The Martian", author: "Andy Weir", category: "Science", image: "https://covers.openlibrary.org/b/isbn/9780553418026-L.jpg" },
  { title: "Contact", author: "Carl Sagan", category: "Science", image: "https://covers.openlibrary.org/b/isbn/9780671004101-L.jpg" },
  { title: "The Three-Body Problem", author: "Cixin Liu", category: "Science", image: "https://covers.openlibrary.org/b/isbn/9780765382030-L.jpg" },
  { title: "Neuromancer", author: "William Gibson", category: "Science", image: "https://covers.openlibrary.org/b/isbn/9780441569595-L.jpg" },

  // Biography (20 books)
  { title: "Educated", author: "Tara Westover", category: "Biography", image: "https://covers.openlibrary.org/b/isbn/9780399590504-L.jpg" },
  { title: "Steve Jobs", author: "Walter Isaacson", category: "Biography", image: "https://covers.openlibrary.org/b/isbn/9781451648539-L.jpg" },
  { title: "The Diary of a Young Girl", author: "Anne Frank", category: "Biography", image: "https://covers.openlibrary.org/b/isbn/9780553296983-L.jpg" },
  { title: "Becoming", author: "Michelle Obama", category: "Biography", image: "https://covers.openlibrary.org/b/isbn/9781524763138-L.jpg" },
  { title: "The Autobiography of Malcolm X", author: "Malcolm X", category: "Biography", image: "https://covers.openlibrary.org/b/isbn/9780345350688-L.jpg" },
  { title: "Long Walk to Freedom", author: "Nelson Mandela", category: "Biography", image: "https://covers.openlibrary.org/b/isbn/9780316548182-L.jpg" },
  { title: "I Know Why the Caged Bird Sings", author: "Maya Angelou", category: "Biography", image: "https://covers.openlibrary.org/b/isbn/9780345514400-L.jpg" },
  { title: "When Breath Becomes Air", author: "Paul Kalanithi", category: "Biography", image: "https://covers.openlibrary.org/b/isbn/9780812988406-L.jpg" },
  { title: "Born a Crime", author: "Trevor Noah", category: "Biography", image: "https://covers.openlibrary.org/b/isbn/9780399588174-L.jpg" },
  { title: "Alexander Hamilton", author: "Ron Chernow", category: "Biography", image: "https://covers.openlibrary.org/b/isbn/9780143034759-L.jpg" },
  { title: "The Glass Castle", author: "Jeannette Walls", category: "Biography", image: "https://covers.openlibrary.org/b/isbn/9780743247542-L.jpg" },
  { title: "Wild", author: "Cheryl Strayed", category: "Biography", image: "https://covers.openlibrary.org/b/isbn/9780307476074-L.jpg" },
  { title: "The Year of Magical Thinking", author: "Joan Didion", category: "Biography", image: "https://covers.openlibrary.org/b/isbn/9781400078431-L.jpg" },
  { title: "Just Kids", author: "Patti Smith", category: "Biography", image: "https://covers.openlibrary.org/b/isbn/9780060936228-L.jpg" },
  { title: "Open", author: "Andre Agassi", category: "Biography", image: "https://covers.openlibrary.org/b/isbn/9780307388407-L.jpg" },
  { title: "Shoe Dog", author: "Phil Knight", category: "Biography", image: "https://covers.openlibrary.org/b/isbn/9781501135910-L.jpg" },
  { title: "The Rise of Theodore Roosevelt", author: "Edmund Morris", category: "Biography", image: "https://covers.openlibrary.org/b/isbn/9780375756788-L.jpg" },
  { title: "Frida", author: "Hayden Herrera", category: "Biography", image: "https://covers.openlibrary.org/b/isbn/9780060915797-L.jpg" },
  { title: "Total Recall", author: "Arnold Schwarzenegger", category: "Biography", image: "https://covers.openlibrary.org/b/isbn/9781451662436-L.jpg" },
  { title: "Greenlights", author: "Matthew McConaughey", category: "Biography", image: "https://covers.openlibrary.org/b/isbn/9780593139134-L.jpg" },

  // Fantasy (20 books)
  { title: "The Hobbit", author: "J. R. R. Tolkien", category: "Fantasy", image: "https://covers.openlibrary.org/b/isbn/9780547928227-L.jpg" },
  { title: "Harry Potter and the Sorcerer's Stone", author: "J. K. Rowling", category: "Fantasy", image: "https://covers.openlibrary.org/b/isbn/9780590353427-L.jpg" },
  { title: "The Name of the Wind", author: "Patrick Rothfuss", category: "Fantasy", image: "https://covers.openlibrary.org/b/isbn/9780756404741-L.jpg" },
  { title: "A Game of Thrones", author: "George R. R. Martin", category: "Fantasy", image: "https://covers.openlibrary.org/b/isbn/9780553593716-L.jpg" },
  { title: "The Fellowship of the Ring", author: "J. R. R. Tolkien", category: "Fantasy", image: "https://covers.openlibrary.org/b/isbn/9780547928210-L.jpg" },
  { title: "The Lion, the Witch and the Wardrobe", author: "C.S. Lewis", category: "Fantasy", image: "https://covers.openlibrary.org/b/isbn/9780064471046-L.jpg" },
  { title: "Mistborn", author: "Brandon Sanderson", category: "Fantasy", image: "https://covers.openlibrary.org/b/isbn/9780765350381-L.jpg" },
  { title: "The Way of Kings", author: "Brandon Sanderson", category: "Fantasy", image: "https://covers.openlibrary.org/b/isbn/9780765326355-L.jpg" },
  { title: "American Gods", author: "Neil Gaiman", category: "Fantasy", image: "https://covers.openlibrary.org/b/isbn/9780063081918-L.jpg" },
  { title: "The Ocean at the End of the Lane", author: "Neil Gaiman", category: "Fantasy", image: "https://covers.openlibrary.org/b/isbn/9780062255655-L.jpg" },
  { title: "The Color of Magic", author: "Terry Pratchett", category: "Fantasy", image: "https://covers.openlibrary.org/b/isbn/9780062225672-L.jpg" },
  { title: "Good Omens", author: "Neil Gaiman & Terry Pratchett", category: "Fantasy", image: "https://covers.openlibrary.org/b/isbn/9780060853983-L.jpg" },
  { title: "The Golden Compass", author: "Philip Pullman", category: "Fantasy", image: "https://covers.openlibrary.org/b/isbn/9780440418320-L.jpg" },
  { title: "Eragon", author: "Christopher Paolini", category: "Fantasy", image: "https://covers.openlibrary.org/b/isbn/9780375826696-L.jpg" },
  { title: "The Princess Bride", author: "William Goldman", category: "Fantasy", image: "https://covers.openlibrary.org/b/isbn/9780156035217-L.jpg" },
  { title: "Uprooted", author: "Naomi Novik", category: "Fantasy", image: "https://covers.openlibrary.org/b/isbn/9780804179034-L.jpg" },
  { title: "The Last Unicorn", author: "Peter S. Beagle", category: "Fantasy", image: "https://covers.openlibrary.org/b/isbn/9780451450524-L.jpg" },
  { title: "The Lies of Locke Lamora", author: "Scott Lynch", category: "Fantasy", image: "https://covers.openlibrary.org/b/isbn/9780553588941-L.jpg" },
  { title: "The Blade Itself", author: "Joe Abercrombie", category: "Fantasy", image: "https://covers.openlibrary.org/b/isbn/9781591025948-L.jpg" },
  { title: "Assassin's Apprentice", author: "Robin Hobb", category: "Fantasy", image: "https://covers.openlibrary.org/b/isbn/9780553573398-L.jpg" },

  // History (20 books)
  { title: "Guns, Germs, and Steel", author: "Jared Diamond", category: "History", image: "https://covers.openlibrary.org/b/isbn/9780393317558-L.jpg" },
  { title: "A People's History of the United States", author: "Howard Zinn", category: "History", image: "https://covers.openlibrary.org/b/isbn/9780062397348-L.jpg" },
  { title: "1776", author: "David McCullough", category: "History", image: "https://covers.openlibrary.org/b/isbn/9780743226721-L.jpg" },
  { title: "Team of Rivals", author: "Doris Kearns Goodwin", category: "History", image: "https://covers.openlibrary.org/b/isbn/9780743270755-L.jpg" },
  { title: "The Wright Brothers", author: "David McCullough", category: "History", image: "https://covers.openlibrary.org/b/isbn/9781476728759-L.jpg" },
  { title: "The Silk Roads", author: "Peter Frankopan", category: "History", image: "https://covers.openlibrary.org/b/isbn/9781101912379-L.jpg" },
  { title: "SPQR", author: "Mary Beard", category: "History", image: "https://covers.openlibrary.org/b/isbn/9781631492228-L.jpg" },
  { title: "The History of the Ancient World", author: "Susan Wise Bauer", category: "History", image: "https://covers.openlibrary.org/b/isbn/9780393059748-L.jpg" },
  { title: "The Rise and Fall of the Third Reich", author: "William L. Shirer", category: "History", image: "https://covers.openlibrary.org/b/isbn/9781451651683-L.jpg" },
  { title: "The Guns of August", author: "Barbara W. Tuchman", category: "History", image: "https://covers.openlibrary.org/b/isbn/9780345476098-L.jpg" },
  { title: "Bury My Heart at Wounded Knee", author: "Dee Brown", category: "History", image: "https://covers.openlibrary.org/b/isbn/9780805066692-L.jpg" },
  { title: "The Warmth of Other Suns", author: "Isabel Wilkerson", category: "History", image: "https://covers.openlibrary.org/b/isbn/9780679763888-L.jpg" },
  { title: "Collapse", author: "Jared Diamond", category: "History", image: "https://covers.openlibrary.org/b/isbn/9780143117001-L.jpg" },
  { title: "1491", author: "Charles C. Mann", category: "History", image: "https://covers.openlibrary.org/b/isbn/9781400032051-L.jpg" },
  { title: "The Crusades", author: "Thomas Asbridge", category: "History", image: "https://covers.openlibrary.org/b/isbn/9780060787295-L.jpg" },
  { title: "The Plantagenets", author: "Dan Jones", category: "History", image: "https://covers.openlibrary.org/b/isbn/9780143124924-L.jpg" },
  { title: "The Tudors", author: "G.J. Meyer", category: "History", image: "https://covers.openlibrary.org/b/isbn/9780385340779-L.jpg" },
  { title: "The Borgias", author: "G.J. Meyer", category: "History", image: "https://covers.openlibrary.org/b/isbn/9780553382457-L.jpg" },
  { title: "Genghis Khan and the Making of the Modern World", author: "Jack Weatherford", category: "History", image: "https://covers.openlibrary.org/b/isbn/9780609809648-L.jpg" },
  { title: "The Six Wives of Henry VIII", author: "Alison Weir", category: "History", image: "https://covers.openlibrary.org/b/isbn/9780802136831-L.jpg" },

  // Adventure (20 books)
  { title: "Into the Wild", author: "Jon Krakauer", category: "Adventure", image: "https://covers.openlibrary.org/b/isbn/9780385486804-L.jpg" },
  { title: "The Call of the Wild", author: "Jack London", category: "Adventure", image: "https://covers.openlibrary.org/b/isbn/9780486264721-L.jpg" },
  { title: "Treasure Island", author: "Robert Louis Stevenson", category: "Adventure", image: "https://covers.openlibrary.org/b/isbn/9780486275598-L.jpg" },
  { title: "Robinson Crusoe", author: "Daniel Defoe", category: "Adventure", image: "https://covers.openlibrary.org/b/isbn/9780486404271-L.jpg" },
  { title: "The Count of Monte Cristo", author: "Alexandre Dumas", category: "Adventure", image: "https://covers.openlibrary.org/b/isbn/9780140449266-L.jpg" },
  { title: "The Adventures of Tom Sawyer", author: "Mark Twain", category: "Adventure", image: "https://covers.openlibrary.org/b/isbn/9780486400778-L.jpg" },
  { title: "The Three Musketeers", author: "Alexandre Dumas", category: "Adventure", image: "https://covers.openlibrary.org/b/isbn/9780486431871-L.jpg" },
  { title: "Journey to the Center of the Earth", author: "Jules Verne", category: "Adventure", image: "https://covers.openlibrary.org/b/isbn/9780486440880-L.jpg" },
  { title: "Twenty Thousand Leagues Under the Sea", author: "Jules Verne", category: "Adventure", image: "https://covers.openlibrary.org/b/isbn/9780486404493-L.jpg" },
  { title: "King Solomon's Mines", author: "H. Rider Haggard", category: "Adventure", image: "https://covers.openlibrary.org/b/isbn/9780486447360-L.jpg" },
  { title: "The Lost World", author: "Arthur Conan Doyle", category: "Adventure", image: "https://covers.openlibrary.org/b/isbn/9780486400600-L.jpg" },
  { title: "Hatchet", author: "Gary Paulsen", category: "Adventure", image: "https://covers.openlibrary.org/b/isbn/9781416936473-L.jpg" },
  { title: "The Adventures of Huckleberry Finn", author: "Mark Twain", category: "Adventure", image: "https://covers.openlibrary.org/b/isbn/9780486280615-L.jpg" },
  { title: "The Jungle Book", author: "Rudyard Kipling", category: "Adventure", image: "https://covers.openlibrary.org/b/isbn/9780451528001-L.jpg" },
  { title: "Endurance", author: "Alfred Lansing", category: "Adventure", image: "https://covers.openlibrary.org/b/isbn/9780465062881-L.jpg" },
  { title: "Moby-Dick", author: "Herman Melville", category: "Adventure", image: "https://covers.openlibrary.org/b/isbn/9780142437247-L.jpg" },
  { title: "Into Thin Air", author: "Jon Krakauer", category: "Adventure", image: "https://covers.openlibrary.org/b/isbn/9780385494786-L.jpg" },
  { title: "Touching the Void", author: "Joe Simpson", category: "Adventure", image: "https://covers.openlibrary.org/b/isbn/9780060730550-L.jpg" },
  { title: "A Walk in the Woods", author: "Bill Bryson", category: "Adventure", image: "https://covers.openlibrary.org/b/isbn/9780767908184-L.jpg" },
  { title: "The River of Doubt", author: "Candice Millard", category: "Adventure", image: "https://covers.openlibrary.org/b/isbn/9780767913737-L.jpg" },

  // Religion (20 books)
  { title: "The World's Religions", author: "Huston Smith", category: "Religion", image: "https://covers.openlibrary.org/b/isbn/9780061660184-L.jpg" },
  { title: "The Gnostic Gospels", author: "Elaine Pagels", category: "Religion", image: "https://covers.openlibrary.org/b/isbn/9780679724537-L.jpg" },
  { title: "The Tao Te Ching", author: "Laozi", category: "Religion", image: "https://covers.openlibrary.org/b/isbn/9780679724346-L.jpg" },
  { title: "The Art of Happiness", author: "Dalai Lama", category: "Religion", image: "https://covers.openlibrary.org/b/isbn/9781573221115-L.jpg" },
  { title: "The Tibetan Book of Living and Dying", author: "Sogyal Rinpoche", category: "Religion", image: "https://covers.openlibrary.org/b/isbn/9780062508348-L.jpg" },
  { title: "Mere Christianity", author: "C.S. Lewis", category: "Religion", image: "https://covers.openlibrary.org/b/isbn/9780060652920-L.jpg" },
  { title: "The Screwtape Letters", author: "C.S. Lewis", category: "Religion", image: "https://covers.openlibrary.org/b/isbn/9780060652937-L.jpg" },
  { title: "Confessions", author: "Saint Augustine", category: "Religion", image: "https://covers.openlibrary.org/b/isbn/9780140441147-L.jpg" },
  { title: "The City of God", author: "Saint Augustine", category: "Religion", image: "https://covers.openlibrary.org/b/isbn/9780140448948-L.jpg" },
  { title: "The Analects", author: "Confucius", category: "Religion", image: "https://covers.openlibrary.org/b/isbn/9780140443486-L.jpg" },
  { title: "The Dhammapada", author: "Buddha", category: "Religion", image: "https://covers.openlibrary.org/b/isbn/9780140442847-L.jpg" },
  { title: "The Upanishads", author: "Various", category: "Religion", image: "https://covers.openlibrary.org/b/isbn/9780140447491-L.jpg" },
  { title: "Zen Mind, Beginner's Mind", author: "Shunryu Suzuki", category: "Religion", image: "https://covers.openlibrary.org/b/isbn/9781590308493-L.jpg" },
  { title: "The Seven Spiritual Laws of Success", author: "Deepak Chopra", category: "Religion", image: "https://covers.openlibrary.org/b/isbn/9781878424112-L.jpg" },
  { title: "The Power of Now", author: "Eckhart Tolle", category: "Religion", image: "https://covers.openlibrary.org/b/isbn/9781577314806-L.jpg" },
  { title: "The Road Less Traveled", author: "M. Scott Peck", category: "Religion", image: "https://covers.openlibrary.org/b/isbn/9780743243155-L.jpg" },
  { title: "Man's Search for Meaning", author: "Viktor E. Frankl", category: "Religion", image: "https://covers.openlibrary.org/b/isbn/9780807014295-L.jpg" },
  { title: "The Purpose Driven Life", author: "Rick Warren", category: "Religion", image: "https://covers.openlibrary.org/b/isbn/9780310337508-L.jpg" },
  { title: "The Quran", author: "Various", category: "Religion", image: "https://covers.openlibrary.org/b/isbn/9780199535958-L.jpg" },
  { title: "The Holy Bible", author: "Various", category: "Religion", image: "https://covers.openlibrary.org/b/isbn/9780310902195-L.jpg" },

  // Poetry (20 books)
  { title: "The Sun and Her Flowers", author: "Rupi Kaur", category: "Poetry", image: "https://covers.openlibrary.org/b/isbn/9781449486792-L.jpg" },
  { title: "Leaves of Grass", author: "Walt Whitman", category: "Poetry", image: "https://covers.openlibrary.org/b/isbn/9780140421996-L.jpg" },
  { title: "Milk and Honey", author: "Rupi Kaur", category: "Poetry", image: "https://covers.openlibrary.org/b/isbn/9781449474256-L.jpg" },
  { title: "Ariel", author: "Sylvia Plath", category: "Poetry", image: "https://covers.openlibrary.org/b/isbn/9780060931728-L.jpg" },
  { title: "The Waste Land", author: "T.S. Eliot", category: "Poetry", image: "https://covers.openlibrary.org/b/isbn/9780156948777-L.jpg" },
  { title: "The Divine Comedy", author: "Dante Alighieri", category: "Poetry", image: "https://covers.openlibrary.org/b/isbn/9780142437223-L.jpg" },
  { title: "Paradise Lost", author: "John Milton", category: "Poetry", image: "https://covers.openlibrary.org/b/isbn/9780140424393-L.jpg" },
  { title: "The Odyssey", author: "Homer", category: "Poetry", image: "https://covers.openlibrary.org/b/isbn/9780140268867-L.jpg" },
  { title: "The Iliad", author: "Homer", category: "Poetry", image: "https://covers.openlibrary.org/b/isbn/9780140275360-L.jpg" },
  { title: "The Aeneid", author: "Virgil", category: "Poetry", image: "https://covers.openlibrary.org/b/isbn/9780140449327-L.jpg" },
  { title: "Howl and Other Poems", author: "Allen Ginsberg", category: "Poetry", image: "https://covers.openlibrary.org/b/isbn/9780872860179-L.jpg" },
  { title: "The Raven and Other Poems", author: "Edgar Allan Poe", category: "Poetry", image: "https://covers.openlibrary.org/b/isbn/9780486269269-L.jpg" },
  { title: "Songs of Innocence and of Experience", author: "William Blake", category: "Poetry", image: "https://covers.openlibrary.org/b/isbn/9780192810892-L.jpg" },
  { title: "The Rime of the Ancient Mariner", author: "Samuel Taylor Coleridge", category: "Poetry", image: "https://covers.openlibrary.org/b/isbn/9780486272665-L.jpg" },
  { title: "A Light in the Attic", author: "Shel Silverstein", category: "Poetry", image: "https://covers.openlibrary.org/b/isbn/9780060256739-L.jpg" },
  { title: "Where the Sidewalk Ends", author: "Shel Silverstein", category: "Poetry", image: "https://covers.openlibrary.org/b/isbn/9780060256678-L.jpg" },
  { title: "The Collected Poems", author: "W.B. Yeats", category: "Poetry", image: "https://covers.openlibrary.org/b/isbn/9780684803548-L.jpg" },
  { title: "The Essential Rumi", author: "Rumi", category: "Poetry", image: "https://covers.openlibrary.org/b/isbn/9780062509598-L.jpg" },
  { title: "The Carrying", author: "Ada Limón", category: "Poetry", image: "https://covers.openlibrary.org/b/isbn/9781571315120-L.jpg" },
  { title: "The Collected Poems", author: "Langston Hughes", category: "Poetry", image: "https://covers.openlibrary.org/b/isbn/9780679643104-L.jpg" },

  // Self Development (20 books)
  { title: "Atomic Habits", author: "James Clear", category: "Self Development", image: "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg" },
  { title: "Rich Dad Poor Dad", author: "Robert T. Kiyosaki", category: "Self Development", image: "https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg" },
  { title: "The 7 Habits of Highly Effective People", author: "Stephen R. Covey", category: "Self Development", image: "https://covers.openlibrary.org/b/isbn/9781982137274-L.jpg" },
  { title: "How to Win Friends and Influence People", author: "Dale Carnegie", category: "Self Development", image: "https://covers.openlibrary.org/b/isbn/9780671027032-L.jpg" },
  { title: "Think and Grow Rich", author: "Napoleon Hill", category: "Self Development", image: "https://covers.openlibrary.org/b/isbn/9781585424337-L.jpg" },
  { title: "The Subtle Art of Not Giving a F*ck", author: "Mark Manson", category: "Self Development", image: "https://covers.openlibrary.org/b/isbn/9780062457714-L.jpg" },
  { title: "The Four Agreements", author: "Don Miguel Ruiz", category: "Self Development", image: "https://covers.openlibrary.org/b/isbn/9781878424310-L.jpg" },
  { title: "The Power of Habit", author: "Charles Duhigg", category: "Self Development", image: "https://covers.openlibrary.org/b/isbn/9780812981605-L.jpg" },
  { title: "Deep Work", author: "Cal Newport", category: "Self Development", image: "https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg" },
  { title: "Mindset", author: "Carol S. Dweck", category: "Self Development", image: "https://covers.openlibrary.org/b/isbn/9780345472328-L.jpg" },
  { title: "Grit", author: "Angela Duckworth", category: "Self Development", image: "https://covers.openlibrary.org/b/isbn/9781501111112-L.jpg" },
  { title: "Outliers", author: "Malcolm Gladwell", category: "Self Development", image: "https://covers.openlibrary.org/b/isbn/9780316017930-L.jpg" },
  { title: "Blink", author: "Malcolm Gladwell", category: "Self Development", image: "https://covers.openlibrary.org/b/isbn/9780316010665-L.jpg" },
  { title: "Quiet", author: "Susan Cain", category: "Self Development", image: "https://covers.openlibrary.org/b/isbn/9780307352156-L.jpg" },
  { title: "Who Moved My Cheese?", author: "Spencer Johnson", category: "Self Development", image: "https://covers.openlibrary.org/b/isbn/9780399144462-L.jpg" },
  { title: "Eat That Frog!", author: "Brian Tracy", category: "Self Development", image: "https://covers.openlibrary.org/b/isbn/9781576754221-L.jpg" },
  { title: "The Miracle Morning", author: "Hal Elrod", category: "Self Development", image: "https://covers.openlibrary.org/b/isbn/9780979019715-L.jpg" },
  { title: "The 5 AM Club", author: "Robin Sharma", category: "Self Development", image: "https://covers.openlibrary.org/b/isbn/9781443456623-L.jpg" },
  { title: "Can't Hurt Me", author: "David Goggins", category: "Self Development", image: "https://covers.openlibrary.org/b/isbn/9781544512280-L.jpg" },
  { title: "Daring Greatly", author: "Brene Brown", category: "Self Development", image: "https://covers.openlibrary.org/b/isbn/9781592408412-L.jpg" },

  // Featured Writers — books by famous Bangladeshi authors
  { title: "Shonkhonil Karagar", author: "Humayun Ahmed", category: "Fiction", image: "https://covers.openlibrary.org/b/isbn/9789848689346-L.jpg" },
  { title: "Misir Ali Omnibus", author: "Humayun Ahmed", category: "Mystery", image: "https://covers.openlibrary.org/b/isbn/9789848689353-L.jpg" },
  { title: "Gitanjali", author: "Rabindranath Tagore", category: "Poetry", image: "https://covers.openlibrary.org/b/isbn/9780684802604-L.jpg" },
  { title: "The Home and the World", author: "Rabindranath Tagore", category: "Fiction", image: "https://covers.openlibrary.org/b/isbn/9780143037569-L.jpg" },
  { title: "Agnibeena", author: "Kazi Nazrul Islam", category: "Poetry", image: "https://covers.openlibrary.org/b/isbn/9789848673796-L.jpg" },
  { title: "The Rebel", author: "Kazi Nazrul Islam", category: "Poetry", image: "https://covers.openlibrary.org/b/isbn/9789848673802-L.jpg" }
];

// ------------------------------------------------------------
// 🎬 HERO SLIDER DATA (the 3 big banner slides on top)
// ------------------------------------------------------------
const heroSlides = [
  { title: "BOOKNEST", subtitle: "UNLIMITED READING", description: "Discover a world of stories.", image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1600" },
  { title: "READ MORE", subtitle: "EXPLORE MORE STORIES", description: "Your next favourite book is waiting.", image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=1600" },
  { title: "YOUR LIBRARY", subtitle: "ANYTIME, ANYWHERE", description: "Enjoy reading without limits.", image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1600" },
];

// ------------------------------------------------------------
// 🎨 Logo COMPONENT — draws the open-book SVG logo
// variant="dark"  -> black logo on yellow bg (for home page)
// variant="light" -> yellow logo on black bg (for footer)
// ------------------------------------------------------------
function Logo({ className = "h-9 w-9", variant = "dark" }) {
  const bg = variant === "light" ? "#ffbd20" : "#000000"; // badge background color
  const fg = variant === "light" ? "#000000" : "#ffbd20"; // book color
  return (
    // viewBox defines internal coordinate space (0-48)
    <svg viewBox="0 0 48 48" className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Rounded-square badge */}
      <rect x="3" y="3" width="42" height="42" rx="11" fill={bg} />
      {/* Two curved pages of an open book */}
      <path d="M24 16.5 Q19 12.5 11 14 L11 33.5 Q19 32 24 35.5 Q29 32 37 33.5 L37 14 Q29 12.5 24 16.5 Z" fill={fg} />
      {/* Center spine (book crease) */}
      <path d="M24 16.5 L24 35.5" stroke={bg} strokeWidth="1.3" strokeLinecap="round" />
      {/* 3 lines on the left page (represents text) */}
      <line x1="14" y1="19.5" x2="20" y2="19.5" stroke={bg} strokeWidth="0.9" strokeLinecap="round" opacity="0.85" />
      <line x1="14" y1="23"   x2="20" y2="23"   stroke={bg} strokeWidth="0.9" strokeLinecap="round" opacity="0.85" />
      <line x1="14" y1="26.5" x2="20" y2="26.5" stroke={bg} strokeWidth="0.9" strokeLinecap="round" opacity="0.85" />
      {/* 3 lines on the right page */}
      <line x1="28" y1="19.5" x2="34" y2="19.5" stroke={bg} strokeWidth="0.9" strokeLinecap="round" opacity="0.85" />
      <line x1="28" y1="23"   x2="34" y2="23"   stroke={bg} strokeWidth="0.9" strokeLinecap="round" opacity="0.85" />
      <line x1="28" y1="26.5" x2="34" y2="26.5" stroke={bg} strokeWidth="0.9" strokeLinecap="round" opacity="0.85" />
    </svg>
  );
}

// ------------------------------------------------------------
// 💳 SUBSCRIPTION PLANS DATA
// Each plan: name, price, period, tagline, feature list
// ------------------------------------------------------------
const plans = {
  basic: {
    name: "Basic",
    price: "৳99",
    period: "/month",
    tagline: "A great start for casual readers.",
    features: ["Limited book collection", "Online reading access", "Basic reading features", "Reading progress tracking"]
  },
  standard: {
    name: "Standard",
    price: "৳249",
    period: "/3 months",
    tagline: "More books and more reading freedom.",
    features: ["Unlimited online reading", "Full book collection", "Access to all categories", "Reading progress tracking", "Save favourite books"]
  },
  premium: {
    name: "Premium",
    price: "৳799",
    period: "/year",
    tagline: "The ultimate experience for book lovers.",
    features: ["Everything in Standard", "Premium book collection", "Unlimited online reading", "Personalized recommendations", "Save favourite books", "Priority support"]
  },
  oneTime: {
    name: "One-Time Access",
    price: "৳199",
    period: "/one time",
    tagline: "Pay once and access a selected book.",
    features: ["No monthly subscription", "Access to selected book", "Online reading access", "One-time payment"]
  },
};

// ------------------------------------------------------------
// 📄 FOOTER PAGE CONTENT (4 pages: Help, Privacy, Terms, Contact)
// Each: icon, title, intro, and multiple section items
// ------------------------------------------------------------
const footerPages = {
  "Help Center": {
    icon: "❓",
    title: "Help Center",
    intro: "Find answers to common questions about BookNest. Search below or browse the most frequently asked topics.",
    items: [
      { heading: "How do I read a book?", body: "Click on any book cover, then press the 'Read Now' button..." },
      { heading: "How do I subscribe to a plan?", body: "Scroll to the 'Choose Your Plan' section..." },
      { heading: "How do I cancel my subscription?", body: "Go to your account settings and select 'Cancel Subscription'..." },
      { heading: "Can I read on multiple devices?", body: "Yes. Your BookNest account works across phones, tablets, and computers..." },
      { heading: "Still need help?", body: "Reach out to our support team at support@booknest.com..." },
    ],
  },
  "Privacy Policy": {
    icon: "🔒",
    title: "Privacy Policy",
    intro: "Your privacy matters to us...",
    items: [
      { heading: "Information we collect", body: "We collect your name, email address, reading history..." },
      { heading: "How we use your data", body: "Your data helps us recommend books you'll love..." },
      { heading: "We never sell your data", body: "We do not sell, rent, or share your personal information..." },
      { heading: "Cookies and tracking", body: "We use cookies to remember your login session and preferences..." },
      { heading: "Your rights", body: "You can request a copy of your data, correct inaccuracies..." },
    ],
  },
  "Terms & Conditions": {
    icon: "📄",
    title: "Terms & Conditions",
    intro: "Please read these terms carefully before using BookNest...",
    items: [
      { heading: "Using BookNest", body: "You must be at least 13 years old to create an account..." },
      { heading: "Your account", body: "You are responsible for keeping your login credentials secure..." },
      { heading: "Content and licensing", body: "All books on BookNest are provided for personal reading only..." },
      { heading: "Payments and refunds", body: "Subscriptions renew automatically unless cancelled..." },
      { heading: "Changes to these terms", body: "We may update these terms from time to time..." },
    ],
  },
  "Contact Us": {
    icon: "✉️",
    title: "Contact Us",
    intro: "We'd love to hear from you...",
    items: [
      { heading: "Email", body: "hello@booknest.com" },
      { heading: "Phone", body: "+880 1234-567890 (Sat–Thu, 10 AM – 6 PM)" },
      { heading: "Office", body: "BookNest HQ, 12 Reading Lane, Dhaka 1207, Bangladesh" },
      { heading: "Social", body: "Follow @booknest on Facebook, Instagram, and YouTube" },
    ],
  },
};

// ------------------------------------------------------------
// 📇 BookCards COMPONENT — shows the grid of book cards
// props: displayBooks (which books to show), onBookClick (what happens on click)
// ------------------------------------------------------------
function BookCards({ displayBooks, onBookClick }) {
  return (
    // CSS Grid: 2 cols on mobile, 3 on tablet, 5 on desktop
    <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-5">
      {displayBooks.map((book, index) => (
        // One card per book
        <div key={index} className="text-center">
          {/* Book cover — clicking calls onBookClick(book) */}
          <button onClick={() => onBookClick(book)} className="group relative block w-full overflow-hidden rounded-xl border-2 border-black bg-white shadow-md transition hover:-translate-y-1">
            {/* Cover image — falls back to placeholder if it fails to load */}
            <img
              src={book.image}
              alt={book.title}
              className="h-64 w-full object-cover transition duration-300 group-hover:scale-105"
              onError={(e) => {
                e.target.onerror = null; // prevent infinite error loop
                e.target.src = "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&q=80";
              }}
            />
            {/* On mouse hover: dark overlay + "Read Now" button */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 transition group-hover:opacity-100">
              <span className="rounded-full bg-[#ffbd20] px-4 py-2 text-xs font-bold text-black">Read Now</span>
            </div>
          </button>
          {/* Book title (bold) */}
          <h3 className="mt-3 text-sm font-bold leading-tight">{book.title}</h3>
          {/* Author name (gray) */}
          <p className="mt-1 text-xs text-gray-600">{book.author}</p>
        </div>
      ))}
    </div>
  );
}

// ------------------------------------------------------------
// 🔍 SearchPage — dedicated search page (not a popup)
// Opens a full new page when search icon is clicked
// ------------------------------------------------------------
function SearchPage({ onBack, onBookClick }) {
  // query = whatever the user has typed
  const [query, setQuery] = useState("");

  // Filter books by title/author matching the typed text
  const results = query.trim() === "" ? [] : books.filter(b =>
    b.title.toLowerCase().includes(query.toLowerCase()) ||
    b.author.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#ffbd20] text-black">
      {/* Header — logo + Back button */}
      <header className="px-4 pt-6 sm:px-6">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between">
          <button onClick={onBack} className="flex items-center gap-2 text-2xl font-black">
            <Logo className="h-9 w-9" variant="dark" />
            <span>BookNest</span>
          </button>
          <button onClick={onBack} className="rounded-full bg-black px-5 py-2.5 text-sm font-bold text-white transition hover:bg-neutral-800">
            ← Back to Home
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6">
        <h1 className="text-4xl font-black">Search Books</h1>

        {/* Search input box */}
        <div className="relative mt-6 max-w-3xl">
          <input
            autoFocus  // cursor is placed here automatically on page open
            type="text"
            placeholder="Search by book title or author..."
            value={query}
            onChange={(e) => setQuery(e.target.value)} // update state on typing
            className="w-full rounded-2xl border-2 border-black bg-white px-6 py-5 pl-14 text-lg font-bold outline-none focus:ring-4 focus:ring-black/20"
          />
          {/* Search icon on the left */}
          <span className="absolute left-6 top-1/2 -translate-y-1/2 text-2xl text-neutral-400">⌕</span>
        </div>

        {/* Results section */}
        <div className="mt-12">
          {query === "" ? (
            // Nothing typed yet
            <div className="rounded-2xl border-2 border-black bg-white p-12 text-center">
              <p className="text-lg font-bold text-neutral-500">Type something to start searching...</p>
            </div>
          ) : results.length === 0 ? (
            // No matches
            <div className="rounded-2xl border-2 border-black bg-white p-12 text-center">
              <p className="text-lg font-bold text-neutral-500">No books found for "{query}"</p>
            </div>
          ) : (
            // Matches found — show results grid
            <div>
              <p className="mb-8 text-lg font-bold">Found {results.length} results for "{query}"</p>
              <BookCards displayBooks={results} onBookClick={onBookClick} />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

// ------------------------------------------------------------
// 🔐 AuthModal — login/signup popup
// type="login" or type="signup"
// onClose -> function to close; switchType -> login<->signup toggle
// ------------------------------------------------------------
function AuthModal({ type, onClose, switchType }) {
  // Form field values
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [success, setSuccess] = useState(false); // whether submit succeeded

  // Called when form is submitted
  const handleSubmit = (e) => {
    e.preventDefault(); // stop page reload
    if (type === "signup" && !name.trim()) return; // block if name empty on signup
    setSuccess(true); // show success screen
  };

  // Success screen
  if (success) {
    return (
      // Clicking outside (dark backdrop) closes the modal
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm" onClick={onClose}>
        {/* Clicking inside doesn't close — stopped propagation */}
        <div className="w-full max-w-sm rounded-2xl bg-white p-8 text-center shadow-2xl" onClick={e => e.stopPropagation()}>
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl text-green-600">✓</div>
          <h2 className="mt-4 text-2xl font-black">{type === "login" ? "Logged In!" : "Account Created!"}</h2>
          <p className="mt-2 text-sm text-neutral-600">{type === "login" ? "Welcome back to BookNest." : `Welcome to BookNest, ${name}!`}</p>
          <button onClick={onClose} className="mt-6 w-full rounded-full bg-black py-3 font-bold text-white transition hover:bg-[#ffbd20] hover:text-black">Continue</button>
        </div>
      </div>
    );
  }

  return (
    // Clicking the outer dark area closes
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm" onClick={onClose}>
      {/* Inner white box — clicks don't propagate to outer */}
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl" onClick={e => e.stopPropagation()}>

        {/* ✕ close button — top-right corner */}
        <button onClick={onClose} className="absolute right-4 top-4 text-2xl text-white/60 hover:text-white z-10" aria-label="Close">×</button>

        {/* Black header */}
        <div className="bg-black px-6 py-8 text-center text-white">
          <h2 className="text-2xl font-black">{type === "login" ? "Welcome Back" : "Create an Account"}</h2>
          <p className="mt-2 text-sm text-white/60">{type === "login" ? "Log in to continue your reading journey." : "Join BookNest and start reading today."}</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          {/* Name field — only shown on signup */}
          {type === "signup" && (
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-widest text-neutral-500">Full Name</label>
              <input type="text" required value={name} onChange={e => setName(e.target.value)} placeholder="John Doe" className="w-full rounded-lg border-2 border-black bg-neutral-50 px-4 py-3 text-sm font-medium outline-none focus:ring-2 focus:ring-[#ffbd20]" />
            </div>
          )}
          {/* Email field */}
          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-widest text-neutral-500">Email</label>
            <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" className="w-full rounded-lg border-2 border-black bg-neutral-50 px-4 py-3 text-sm font-medium outline-none focus:ring-2 focus:ring-[#ffbd20]" />
          </div>
          {/* Password field */}
          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-widest text-neutral-500">Password</label>
            <input type="password" required value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" className="w-full rounded-lg border-2 border-black bg-neutral-50 px-4 py-3 text-sm font-medium outline-none focus:ring-2 focus:ring-[#ffbd20]" />
          </div>
          {/* Submit button */}
          <button type="submit" className="mt-2 w-full rounded-full bg-black py-3 font-bold text-white transition hover:bg-[#ffbd20] hover:text-black">
            {type === "login" ? "Log In" : "Sign Up"}
          </button>
          {/* Link to switch Login <-> Signup */}
          <p className="text-center text-sm text-neutral-600">
            {type === "login" ? "Don't have an account? " : "Already have an account? "}
            <button type="button" onClick={switchType} className="font-bold text-black hover:underline">
              {type === "login" ? "Sign Up" : "Log In"}
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}

// ------------------------------------------------------------
// ⚙️ AdminPage — admin dashboard
// Shows stat cards + a books table
// ------------------------------------------------------------
function AdminPage({ onBack }) {
  return (
    <div className="min-h-screen bg-neutral-100 text-neutral-900">
      {/* Black header */}
      <header className="border-b-2 border-black bg-black text-white">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Logo className="h-8 w-8" variant="light" />
            <h1 className="text-xl font-black">BookNest Admin</h1>
          </div>
          <button onClick={onBack} className="rounded-full bg-[#ffbd20] px-5 py-2 text-sm font-bold text-black transition hover:bg-white">
            ← Exit Dashboard
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6">
        <h2 className="text-3xl font-black">Dashboard Overview</h2>

        {/* 4 stat cards */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {[
            { label: "Total Books", value: books.length, icon: "📚" }, // total books (books.length)
            { label: "Total Users", value: "1,248", icon: "👥" },
            { label: "Active Subs", value: "432", icon: "⭐" },
            { label: "Total Revenue", value: "৳45,600", icon: "💰" },
          ].map((stat, i) => (
            <div key={i} className="rounded-2xl border-2 border-black bg-white p-6 shadow-sm">
              <div className="text-3xl">{stat.icon}</div>
              <p className="mt-4 text-xs font-bold uppercase tracking-widest text-neutral-500">{stat.label}</p>
              <p className="mt-1 text-2xl font-black">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Books table */}
        <div className="mt-10">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-2xl font-black">Book Inventory</h3>
            <button className="rounded-full bg-black px-5 py-2 text-sm font-bold text-white transition hover:bg-[#ffbd20] hover:text-black">
              + Add New Book
            </button>
          </div>

          {/* Table (demo — shows first 15 books only) */}
          <div className="overflow-hidden rounded-2xl border-2 border-black bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                {/* Table header */}
                <thead className="bg-black text-white">
                  <tr>
                    <th className="px-6 py-4 font-bold">Cover</th>
                    <th className="px-6 py-4 font-bold">Title</th>
                    <th className="px-6 py-4 font-bold">Author</th>
                    <th className="px-6 py-4 font-bold">Category</th>
                    <th className="px-6 py-4 font-bold text-right">Actions</th>
                  </tr>
                </thead>
                {/* Table body — first 15 books */}
                <tbody className="divide-y divide-neutral-200">
                  {books.slice(0, 15).map((book, i) => (
                    <tr key={i} className="hover:bg-neutral-50 transition">
                      <td className="px-6 py-3">
                        <img src={book.image} alt={book.title} className="h-14 w-10 rounded object-cover border border-neutral-200" />
                      </td>
                      <td className="px-6 py-3 font-bold">{book.title}</td>
                      <td className="px-6 py-3 text-neutral-600">{book.author}</td>
                      <td className="px-6 py-3">
                        <span className="rounded-full bg-[#ffbd20] px-3 py-1 text-xs font-bold text-black">{book.category}</span>
                      </td>
                      <td className="px-6 py-3 text-right">
                        <button className="font-bold text-blue-600 hover:underline mr-3">Edit</button>
                        <button className="font-bold text-red-600 hover:underline">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="border-t-2 border-black bg-neutral-50 px-6 py-4 text-center text-sm font-semibold text-neutral-500">
              Showing 15 of {books.length} books. (Demo Data)
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// ------------------------------------------------------------
// 📖 ReadingView — the book reading page
// page = current page number (1 to 5)
// ------------------------------------------------------------
function ReadingView({ book, onBack }) {
  const [page, setPage] = useState(1); // start at page 1

  // Sample pages (in a real app, each book would have its own content)
  const samplePages = [
    { title: "Chapter One", content: "The evening was quiet..." },
    { title: "Chapter One (continued)", content: "Time moves differently..." },
    { title: "Chapter Two", content: "Every book is a door..." },
    { title: "Chapter Two (continued)", content: "Perhaps that is the true magic..." },
    { title: "Chapter Three", content: "The last page is never truly the end..." }
  ];

  const totalPages = samplePages.length;        // total = 5
  const currentContent = samplePages[page - 1]; // current page content

  return (
    <div className="min-h-screen bg-[#ffbd20] text-black">
      {/* Header */}
      <header className="px-4 pt-6 sm:px-6">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <button onClick={onBack} className="flex items-center gap-2 text-2xl font-black">
            <Logo className="h-9 w-9" variant="dark" />
            <span>BookNest</span>
          </button>
          <button onClick={onBack} className="rounded-full bg-black px-5 py-2.5 text-sm font-bold text-white transition hover:bg-neutral-800">
            ← Back to Books
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        {/* Book info card (cover + title + author) */}
        <div className="mb-6 flex flex-col gap-6 rounded-2xl border-2 border-black bg-black p-6 text-white sm:flex-row">
          <img src={book.image} alt={book.title} className="h-56 w-40 self-center rounded-lg object-cover sm:self-start" onError={(e) => { e.target.style.display = 'none'; }} />
          <div className="flex flex-col justify-center">
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-[#ffbd20]">{book.category}</p>
            <h1 className="text-3xl font-black leading-tight">{book.title}</h1>
            <p className="mt-2 text-sm text-white/70">by {book.author}</p>
            <p className="mt-4 text-xs font-semibold text-white/50">Free Preview • {totalPages} pages available</p>
          </div>
        </div>

        {/* Reading area — white page */}
        <div className="rounded-2xl border-2 border-black bg-white p-8 shadow-lg sm:p-12">
          <h2 className="mb-6 text-xl font-black">{currentContent.title}</h2>
          {/* Splitting content by "\n\n" makes separate paragraphs */}
          <div className="space-y-5 text-base leading-8 text-neutral-800">
            {currentContent.content.split("\n\n").map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </div>

        {/* Navigation (Previous/Next) */}
        <div className="mt-6 flex items-center justify-between rounded-2xl border-2 border-black bg-black p-4 text-white">
          {/* Previous — disabled on page 1 */}
          <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} className="rounded-full bg-[#ffbd20] px-5 py-2 text-sm font-bold text-black transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-30">← Previous</button>
          {/* Current page number */}
          <span className="text-sm font-bold">Page {page} of {totalPages}</span>
          {/* Next — disabled on last page */}
          <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="rounded-full bg-[#ffbd20] px-5 py-2 text-sm font-bold text-black transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-30">Next →</button>
        </div>

        {/* Subscription prompt at the end */}
        <div className="mt-6 rounded-2xl bg-black p-8 text-center text-white">
          <p className="text-sm font-bold uppercase tracking-widest text-[#ffbd20]">Free Preview</p>
          <h2 className="mt-3 text-2xl font-black">Subscribe to unlock the full book</h2>
          <p className="mt-2 text-sm text-white/70">You've reached the end of the free sample...</p>
          <button
            onClick={() => {
              onBack(); // go back to home first
              setTimeout(() => {
                document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" }); // then scroll to pricing
              }, 100);
            }}
            className="mt-6 inline-block rounded-full bg-[#ffbd20] px-8 py-3 font-bold text-black transition hover:bg-white"
          >
            View Subscription Plans
          </button>
        </div>
      </main>
    </div>
  );
}

// ------------------------------------------------------------
// 💳 CheckoutPage — subscription checkout page
// Left: order summary. Right: payment form.
// ------------------------------------------------------------
function CheckoutPage({ plan, onBack }) {
  // All form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [method, setMethod] = useState("bkash"); // bKash / Nagad / Card
  const [mobile, setMobile] = useState(""); // bKash/Nagad mobile
  const [pin, setPin] = useState(""); // bKash/Nagad PIN
  const [cardNumber, setCardNumber] = useState(""); // card number
  const [cardExpiry, setCardExpiry] = useState(""); // MM/YY
  const [cardCvv, setCardCvv] = useState(""); // CVV
  const [cardName, setCardName] = useState(""); // name on card
  const [error, setError] = useState(""); // error message
  const [success, setSuccess] = useState(false); // payment succeeded?

  // Card number: add a space after every 4 digits
  const handleCardNumber = (value) => {
    const digits = value.replace(/\D/g, "").slice(0, 16); // digits only, max 16
    setCardNumber(digits.replace(/(.{4})/g, "$1 ").trim()); // "1234 5678 9012 3456"
  };

  // Expiry: "1228" -> "12/28"
  const handleExpiry = (value) => {
    const digits = value.replace(/\D/g, "").slice(0, 4);
    setCardExpiry(digits.length >= 3 ? digits.slice(0, 2) + "/" + digits.slice(2) : digits);
  };

  // Submit check — all validations go here
  const handleSubmit = (e) => {
    e.preventDefault();
    setError(""); // clear previous error

    // Name empty?
    if (!name.trim()) return setError("Please enter your full name.");
    // Email invalid format?
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Please enter a valid email address.");

    // bKash/Nagad selected
    if (method === "bkash" || method === "nagad") {
      // 11 digits, starts with 01?
      if (!/^01\d{9}$/.test(mobile)) return setError(`Please enter a valid ${method} 11-digit mobile number (e.g., 01712345678).`);
      // 4–5 digit PIN?
      if (!/^\d{4,5}$/.test(pin)) return setError(`Please enter your ${method} PIN (4–5 digits).`);
    }
    // Card selected
    else if (method === "card") {
      const cleaned = cardNumber.replace(/\s/g, "");
      if (!/^\d{16}$/.test(cleaned)) return setError("Please enter a valid 16-digit card number.");
      if (!/^\d{2}\/\d{2}$/.test(cardExpiry)) return setError("Please enter the expiry date as MM/YY.");
      if (!/^\d{3}$/.test(cardCvv)) return setError("Please enter the 3-digit CVV.");
      if (!cardName.trim()) return setError("Please enter the name printed on the card.");
    }

    setSuccess(true); // all good — show success screen
  };

  // Success screen
  if (success) {
    return (
      <div className="min-h-screen bg-neutral-100 text-neutral-900">
        <header className="border-b-2 border-black bg-[#ffbd20]">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
            <button onClick={onBack} className="flex items-center gap-2 text-2xl font-black"><Logo className="h-9 w-9" variant="dark" /><span>BookNest</span></button>
            <button onClick={onBack} className="rounded-full bg-black px-5 py-2 text-sm font-bold text-white transition hover:bg-neutral-800">← Back to Home</button>
          </div>
        </header>
        <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
          <div className="rounded-2xl border-2 border-black bg-white p-8 text-center shadow-lg sm:p-12">
            {/* Big checkmark icon */}
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#ffbd20] text-5xl">✓</div>
            <h1 className="mt-6 text-3xl font-black">Welcome to {plan.name}!</h1>
            <p className="mt-3 text-sm leading-7 text-neutral-600">Your payment was successful. A confirmation email has been sent to <strong className="text-black">{email}</strong>.</p>

            {/* Order summary box */}
            <div className="mt-8 rounded-xl border-2 border-black bg-neutral-50 p-5 text-left">
              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-neutral-500">Order Summary</p>
              <div className="space-y-3">
                <div className="flex justify-between text-sm"><span className="text-neutral-600">Plan</span><span className="font-bold">{plan.name}</span></div>
                <div className="flex justify-between text-sm"><span className="text-neutral-600">Amount</span><span className="font-bold">{plan.price}{plan.period}</span></div>
                <div className="flex justify-between text-sm"><span className="text-neutral-600">Paid via</span><span className="font-bold capitalize">{method}</span></div>
                {/* Card: last 4 digits; Mobile: masked number */}
                {method === "card" ? (
                  <div className="flex justify-between text-sm"><span className="text-neutral-600">Card</span><span className="font-bold">**** **** **** {cardNumber.replace(/\s/g, "").slice(-4)}</span></div>
                ) : (
                  <div className="flex justify-between text-sm"><span className="text-neutral-600">Mobile</span><span className="font-bold">{mobile.slice(0, 3)}****{mobile.slice(-3)}</span></div>
                )}
                <div className="flex justify-between text-sm"><span className="text-neutral-600">Name</span><span className="font-bold">{name}</span></div>
              </div>
            </div>

            <button onClick={onBack} className="mt-8 w-full rounded-full bg-black py-3 font-bold text-white transition hover:bg-[#ffbd20] hover:text-black">Start Reading</button>
          </div>
        </div>
      </div>
    );
  }

  // Checkout form (when not yet successful)
  return (
    <div className="min-h-screen bg-neutral-100 text-neutral-900">
      <header className="border-b-2 border-black bg-[#ffbd20]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <button onClick={onBack} className="flex items-center gap-2 text-2xl font-black"><Logo className="h-9 w-9" variant="dark" /><span>BookNest</span></button>
          <button onClick={onBack} className="rounded-full bg-black px-5 py-2 text-sm font-bold text-white transition hover:bg-neutral-800">← Back to Home</button>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {/* Black hero banner */}
        <div className="mb-8 rounded-2xl bg-black p-8 text-white sm:p-12">
          <p className="text-xs font-bold uppercase tracking-[4px] text-[#ffbd20]">BookNest • Checkout</p>
          <h1 className="mt-3 text-4xl font-black sm:text-5xl">Complete Your Subscription</h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-white/70 sm:text-base">You're one step away from unlimited reading...</p>
        </div>

        {/* Two columns: left = summary, right = form */}
        <div className="grid gap-6 lg:grid-cols-[1fr_1.5fr]">

          {/* Left — order summary */}
          <aside className="lg:sticky lg:top-6 lg:self-start">
            <div className="rounded-2xl border-2 border-black bg-white p-6 shadow-sm">
              <h2 className="text-lg font-black">Order Summary</h2>
              <p className="mt-1 text-xs text-neutral-500">{plan.tagline}</p>
              {/* Yellow price box */}
              <div className="my-5 rounded-xl bg-[#ffbd20] p-4">
                <p className="text-xs font-bold uppercase tracking-widest text-black/70">{plan.name} Plan</p>
                <p className="mt-1 text-3xl font-black">{plan.price}<span className="text-sm font-semibold text-black/60">{plan.period}</span></p>
              </div>
              <p className="mb-2 text-xs font-bold uppercase tracking-widest text-neutral-500">Features included</p>
              {/* Plan features list */}
              <ul className="space-y-2 text-sm">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2"><span className="mt-0.5 text-[#ffbd20]">✓</span><span className="text-neutral-700">{f}</span></li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Right — payment form */}
          <main className="rounded-2xl border-2 border-black bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-black">Payment Details</h2>
            <p className="mt-1 text-sm text-neutral-600">Your information is encrypted and securely processed.</p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              {/* Name and email — side by side */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-widest text-neutral-500">Full name</label>
                  <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="w-full rounded-lg border-2 border-black bg-neutral-50 px-4 py-3 text-sm font-medium outline-none focus:ring-2 focus:ring-[#ffbd20]" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-widest text-neutral-500">Email address</label>
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="w-full rounded-lg border-2 border-black bg-neutral-50 px-4 py-3 text-sm font-medium outline-none focus:ring-2 focus:ring-[#ffbd20]" />
                </div>
              </div>

              {/* 3 payment method buttons */}
              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-neutral-500">Payment method</label>
                <div className="grid grid-cols-3 gap-3">
                  {[{ id: "bkash", label: "bKash" }, { id: "nagad", label: "Nagad" }, { id: "card", label: "Card" }].map((m) => (
                    <button
                      type="button"
                      key={m.id}
                      onClick={() => { setMethod(m.id); setError(""); }} // switch method + clear error
                      className={`rounded-lg border-2 py-3 text-sm font-bold transition ${method === m.id ? "border-black bg-[#ffbd20] text-black" : "border-neutral-300 bg-white text-neutral-600 hover:border-black"}`}
                    >{m.label}</button>
                  ))}
                </div>
              </div>

              {/* bKash/Nagad fields — shown when selected */}
              {(method === "bkash" || method === "nagad") && (
                <div className="space-y-4 rounded-xl border-2 border-dashed border-neutral-300 bg-neutral-50 p-5">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#e2136e] text-xs font-black text-white">{method === "bkash" ? "bK" : "N"}</span>
                    <p className="text-sm font-bold capitalize">{method} payment details</p>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold uppercase tracking-widest text-neutral-500">Mobile number</label>
                    {/* Digits only, max 11 */}
                    <input type="tel" value={mobile} onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 11))} placeholder="01XXXXXXXXX" className="w-full rounded-lg border-2 border-black bg-white px-4 py-3 text-sm font-medium outline-none focus:ring-2 focus:ring-[#ffbd20]" />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold uppercase tracking-widest text-neutral-500">PIN</label>
                    <input type="password" value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 5))} placeholder="••••" className="w-full rounded-lg border-2 border-black bg-white px-4 py-3 text-sm font-medium outline-none focus:ring-2 focus:ring-[#ffbd20]" />
                  </div>
                  <p className="text-xs text-neutral-500">💡 Demo: use any 11-digit number (e.g., 01712345678) and any 4-digit PIN (e.g., 1234).</p>
                </div>
              )}

              {/* Card fields — shown when Card is selected */}
              {method === "card" && (
                <div className="space-y-4 rounded-xl border-2 border-dashed border-neutral-300 bg-neutral-50 p-5">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black text-xs font-black text-white">💳</span>
                    <p className="text-sm font-bold">Card details</p>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold uppercase tracking-widest text-neutral-500">Card number</label>
                    <input type="text" value={cardNumber} onChange={(e) => handleCardNumber(e.target.value)} placeholder="1234 5678 9012 3456" className="w-full rounded-lg border-2 border-black bg-white px-4 py-3 text-sm font-medium outline-none focus:ring-2 focus:ring-[#ffbd20]" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="mb-1 block text-xs font-bold uppercase tracking-widest text-neutral-500">Expiry (MM/YY)</label>
                      <input type="text" value={cardExpiry} onChange={(e) => handleExpiry(e.target.value)} placeholder="MM/YY" className="w-full rounded-lg border-2 border-black bg-white px-4 py-3 text-sm font-medium outline-none focus:ring-2 focus:ring-[#ffbd20]" />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold uppercase tracking-widest text-neutral-500">CVV</label>
                      <input type="password" value={cardCvv} onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, "").slice(0, 3))} placeholder="123" className="w-full rounded-lg border-2 border-black bg-white px-4 py-3 text-sm font-medium outline-none focus:ring-2 focus:ring-[#ffbd20]" />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold uppercase tracking-widest text-neutral-500">Name on card</label>
                    <input type="text" value={cardName} onChange={(e) => setCardName(e.target.value)} placeholder="As printed on card" className="w-full rounded-lg border-2 border-black bg-white px-4 py-3 text-sm font-medium outline-none focus:ring-2 focus:ring-[#ffbd20]" />
                  </div>
                  <p className="text-xs text-neutral-500">💡 Demo: use any 16-digit number (e.g., 4242 4242 4242 4242), expiry 12/28, CVV 123.</p>
                </div>
              )}

              {/* Error message — shown in a red box if any */}
              {error && (
                <div className="rounded-lg border-2 border-red-500 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">⚠ {error}</div>
              )}

              {/* Submit button */}
              <button type="submit" className="w-full rounded-full bg-black py-3.5 font-bold text-white transition hover:bg-[#ffbd20] hover:text-black">Pay {plan.price}{plan.period} securely</button>
              <p className="text-center text-xs text-neutral-500">🔒 Secure checkout • Cancel anytime from your account settings</p>
            </form>
          </main>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-16 border-t-2 border-black bg-black px-6 py-10 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2"><Logo className="h-9 w-9" variant="light" /><p className="text-xl font-black">BookNest</p></div>
          <p className="text-xs text-white/50">© 2026 BookNest. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

// ============================================================
// 🚀 MAIN APP — controls the whole app
// Holds all state; decides which page to show
// ============================================================
function App() {
  // ---- All states (the app's current condition) ----

  const [currentSlide, setCurrentSlide] = useState(0);            // hero slider — current slide
  const [selectedCategory, setSelectedCategory] = useState(null);  // chosen category (null = home)
  const [selectedWriter, setSelectedWriter] = useState(null);      // chosen writer
  const [selectedBook, setSelectedBook] = useState(null);          // which book to read
  const [selectedPage, setSelectedPage] = useState(null);          // which footer page
  const [selectedPlan, setSelectedPlan] = useState(null);          // which plan chosen

  // Navbar states
  const [showSearchPage, setShowSearchPage] = useState(false);     // search page open?
  const [showLogin, setShowLogin] = useState(false);               // login modal open?
  const [showSignup, setShowSignup] = useState(false);             // signup modal open?
  const [showAdmin, setShowAdmin] = useState(false);               // admin page open?

  // ---- Hero slider auto-change (every 4 seconds) ----
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((previous) => (previous + 1) % heroSlides.length); // move to next slide
    }, 4000);
    return () => clearInterval(timer); // stop timer if component unmounts
  }, []); // [] means: run only on first mount

  // Manual slide change
  const previousSlide = () => setCurrentSlide((currentSlide - 1 + heroSlides.length) % heroSlides.length);
  const nextSlide = () => setCurrentSlide((currentSlide + 1) % heroSlides.length);

  // Category list
  const categories = ["Fiction", "Romance", "Thriller", "Mystery", "Science", "Biography", "Fantasy", "History", "Adventure", "Religion", "Poetry", "Self Development"];

  // Featured writers list
  const featuredWriters = ["Humayun Ahmed", "Rabindranath Tagore", "Kazi Nazrul Islam", "J. K. Rowling", "George Orwell"];

  // ---- Which page to show? (priority order) ----

  // First: admin
  if (showAdmin) return <AdminPage onBack={() => setShowAdmin(false)} />;
  // Then: search page
  if (showSearchPage) return <SearchPage onBack={() => setShowSearchPage(false)} onBookClick={setSelectedBook} />;
  // Then: reading page
  if (selectedBook) return <ReadingView book={selectedBook} onBack={() => setSelectedBook(null)} />;
  // Then: checkout
  if (selectedPlan) return <CheckoutPage plan={selectedPlan} onBack={() => setSelectedPlan(null)} />;

  // ---- Footer page (Help Center, Privacy, etc.) ----
  if (selectedPage) {
    const page = footerPages[selectedPage];
    return (
      <div className="min-h-screen bg-neutral-100 text-neutral-900">
        {/* Header */}
        <header className="border-b-2 border-black bg-[#ffbd20]">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
            <button onClick={() => setSelectedPage(null)} className="flex items-center gap-2 text-2xl font-black"><Logo className="h-9 w-9" variant="dark" /><span>BookNest</span></button>
            <button onClick={() => setSelectedPage(null)} className="rounded-full bg-black px-5 py-2 text-sm font-bold text-white transition hover:bg-neutral-800">← Back to Home</button>
          </div>
        </header>

        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          {/* Big black banner */}
          <div className="mb-8 rounded-2xl bg-black p-8 text-white sm:p-12">
            <p className="text-xs font-bold uppercase tracking-[4px] text-[#ffbd20]">BookNest • Support Center</p>
            <h1 className="mt-3 text-4xl font-black sm:text-5xl">{page.title}</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-white/70 sm:text-base">{page.intro}</p>
          </div>

          {/* Two columns: left sidebar, right content */}
          <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
            {/* Sidebar */}
            <aside className="lg:sticky lg:top-6 lg:self-start">
              <div className="rounded-xl border-2 border-black bg-white p-2 shadow-sm">
                <p className="px-3 py-3 text-xs font-bold uppercase tracking-widest text-neutral-500">Browse Topics</p>
                {/* All page links — active one is yellow */}
                {Object.keys(footerPages).map((key) => {
                  const isActive = key === selectedPage;
                  return (
                    <button key={key} onClick={() => setSelectedPage(key)} className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-semibold transition ${isActive ? "bg-[#ffbd20] text-black" : "text-neutral-700 hover:bg-neutral-100"}`}>
                      <span className="text-lg">{footerPages[key].icon}</span><span>{key}</span>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Main content — different layout per page */}
            <main className="space-y-4">

              {/* Help Center — search + accordion */}
              {selectedPage === "Help Center" && (
                <>
                  <div className="relative">
                    <input type="text" placeholder="Search for help articles..." className="w-full rounded-xl border-2 border-black bg-white px-5 py-4 pl-12 text-sm font-semibold outline-none focus:ring-2 focus:ring-[#ffbd20]" />
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-neutral-500">⌕</span>
                  </div>
                  {/* details/summary = click to open/close */}
                  {page.items.map((item, i) => (
                    <details key={i} className="group rounded-xl border-2 border-black bg-white p-5 shadow-sm" open={i === 0}>
                      <summary className="flex cursor-pointer items-center justify-between gap-4 text-base font-black">
                        <span>{item.heading}</span>
                        <span className="text-2xl text-[#ffbd20] transition group-open:rotate-45">+</span>
                      </summary>
                      <p className="mt-3 text-sm leading-7 text-neutral-700">{item.body}</p>
                    </details>
                  ))}
                </>
              )}

              {/* Privacy / Terms — numbered sections */}
              {(selectedPage === "Privacy Policy" || selectedPage === "Terms & Conditions") && (
                <>
                  <div className="rounded-xl border-2 border-black bg-white px-5 py-3 text-xs font-semibold text-neutral-600">Last updated: December 14, 2026</div>
                  {page.items.map((item, i) => (
                    <div key={i} className="rounded-xl border-2 border-black bg-white p-6 shadow-sm">
                      <h2 className="flex items-center gap-3 text-lg font-black">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#ffbd20] text-sm text-black">{i + 1}</span>
                        {item.heading}
                      </h2>
                      <p className="mt-3 pl-11 text-sm leading-7 text-neutral-700">{item.body}</p>
                    </div>
                  ))}
                </>
              )}

              {/* Contact Us — form + info cards */}
              {selectedPage === "Contact Us" && (
                <>
                  <div className="rounded-xl border-2 border-black bg-white p-6 shadow-sm sm:p-8">
                    <h2 className="text-xl font-black">Send us a message</h2>
                    <p className="mt-1 text-sm text-neutral-600">Fill out the form and our team will get back within 24 hours.</p>
                    {/* Form (demo — submit prevented) */}
                    <form className="mt-5 grid gap-4" onSubmit={(e) => e.preventDefault()}>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <input type="text" placeholder="Your name" className="w-full rounded-lg border-2 border-black bg-neutral-50 px-4 py-3 text-sm font-medium outline-none focus:ring-2 focus:ring-[#ffbd20]" />
                        <input type="email" placeholder="Your email" className="w-full rounded-lg border-2 border-black bg-neutral-50 px-4 py-3 text-sm font-medium outline-none focus:ring-2 focus:ring-[#ffbd20]" />
                      </div>
                      <input type="text" placeholder="Subject" className="w-full rounded-lg border-2 border-black bg-neutral-50 px-4 py-3 text-sm font-medium outline-none focus:ring-2 focus:ring-[#ffbd20]" />
                      <textarea placeholder="Your message" rows={5} className="w-full resize-none rounded-lg border-2 border-black bg-neutral-50 px-4 py-3 text-sm font-medium outline-none focus:ring-2 focus:ring-[#ffbd20]"></textarea>
                      <button type="submit" className="w-fit rounded-full bg-black px-8 py-3 font-bold text-white transition hover:bg-[#ffbd20] hover:text-black">Send Message</button>
                    </form>
                  </div>
                  {/* Contact info cards */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    {page.items.map((item, i) => (
                      <div key={i} className="rounded-xl border-2 border-black bg-white p-5 shadow-sm transition hover:-translate-y-1">
                        <p className="text-xs font-bold uppercase tracking-widest text-neutral-500">{item.heading}</p>
                        <p className="mt-2 text-sm font-semibold leading-6">{item.body}</p>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </main>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 border-t-2 border-black bg-black px-6 py-10 text-white">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2"><Logo className="h-9 w-9" variant="light" /><p className="text-xl font-black">BookNest</p></div>
            <p className="text-xs text-white/50">© 2026 BookNest. All rights reserved.</p>
          </div>
        </footer>
      </div>
    );
  }

  // ---- Category or writer page ----
  if (selectedCategory || selectedWriter) {
    let displayBooks = books; // default: all books
    let pageTitle = "All Books";

    // If a category is chosen, filter by that category
    if (selectedCategory) {
      displayBooks = selectedCategory === "All" ? books : books.filter((b) => b.category === selectedCategory);
      pageTitle = selectedCategory === "All" ? "All Books" : `${selectedCategory} Books`;
    }
    // If a writer is chosen, filter by that writer
    else if (selectedWriter) {
      displayBooks = books.filter((b) => b.author === selectedWriter);
      pageTitle = `Books by ${selectedWriter}`;
    }

    return (
      <div className="min-h-screen w-full bg-[#ffbd20] text-black">
        <main className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6">
          {/* Logo (click goes home) */}
          <button onClick={() => { setSelectedCategory(null); setSelectedWriter(null); }} className="mb-8 flex items-center gap-2 text-2xl font-black">
            <Logo className="h-9 w-9" variant="dark" /><span>BookNest</span>
          </button>

          {/* Page title + Back button */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b-4 border-black pb-4">
            <div>
              <h1 className="text-4xl font-black uppercase">{pageTitle}</h1>
              <p className="mt-2 text-sm font-semibold">Showing all {displayBooks.length} books</p>
            </div>
            <button onClick={() => { setSelectedCategory(null); setSelectedWriter(null); }} className="rounded-full bg-black px-5 py-2.5 text-sm font-bold text-white transition hover:bg-neutral-800">← Back to Home</button>
          </div>

          {/* Books available? show them : else a message */}
          {displayBooks.length > 0 ? (
            <BookCards displayBooks={displayBooks} onBookClick={setSelectedBook} />
          ) : (
            <div className="rounded-2xl border-2 border-black bg-white p-12 text-center">
              <h2 className="text-2xl font-bold">No books available yet!</h2>
            </div>
          )}
        </main>

        <footer className="mt-20 w-full bg-[#101010] px-6 py-12 text-white">
          <div className="text-center text-xs text-white/50">© 2026 BookNest. All rights reserved.</div>
        </footer>
      </div>
    );
  }

  // ---- HOME PAGE (default) ----
  return (
    <div className="min-h-screen w-full overflow-hidden bg-[#ffbd20] text-black">

      {/* ==== NAVBAR ==== */}
      <header className="px-4 pt-3 sm:px-6">
        <nav className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4">

          {/* Left — logo + name */}
          <a href="#home" className="flex items-center gap-2 text-2xl font-black">
            <Logo className="h-10 w-10" variant="dark" />
            <span>BookNest</span>
          </a>

          {/* Middle — menu links (black pill background) */}
          <div className="flex flex-wrap items-center gap-6 rounded-full bg-black px-6 py-3 text-sm font-semibold text-white">
            <a href="#home" className="transition hover:text-[#ffbd20]">Home</a>
            <a href="#books" className="transition hover:text-[#ffbd20]">Books</a>
            <a href="#categories" className="transition hover:text-[#ffbd20]">Categories</a>
            <a href="#writers" className="transition hover:text-[#ffbd20]">Writers</a>
            <a href="#pricing" className="transition hover:text-[#ffbd20]">Pricing</a>
          </div>

          {/* Right — buttons */}
          <div className="flex items-center gap-3 text-sm font-semibold">
            {/* Search icon -> opens a new page */}
            <button onClick={() => setShowSearchPage(true)} type="button" aria-label="Search" className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-white hover:bg-neutral-800 transition">⌕</button>
            {/* Admin -> admin page */}
            <button onClick={() => setShowAdmin(true)} className="hover:underline">Admin</button>
            {/* Log In -> login modal */}
            <button onClick={() => setShowLogin(true)} className="hover:underline">Log In</button>
            {/* Sign Up -> signup modal */}
            <button onClick={() => setShowSignup(true)} className="rounded-full bg-black px-5 py-2.5 text-white transition hover:bg-neutral-800">Sign Up</button>
          </div>
        </nav>
      </header>

      {/* ==== HERO SLIDER ==== */}
      <section id="home" className="mx-auto mt-3 max-w-[1440px] px-4 sm:px-6">
        <div className="relative h-[400px] overflow-hidden rounded-2xl bg-black sm:h-[480px]">
          {/* Current slide image */}
          <img src={heroSlides[currentSlide].image} alt="BookNest Library" className="absolute inset-0 h-full w-full object-cover" />
          {/* Dark overlay on the image */}
          <div className="absolute inset-0 bg-black/50" />
          {/* Center text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white sm:px-16">
            <p className="mb-3 text-sm font-bold tracking-[4px] text-[#ffbd20]">{heroSlides[currentSlide].subtitle}</p>
            <h1 className="text-4xl font-black sm:text-6xl">{heroSlides[currentSlide].title}</h1>
            <p className="mt-4 max-w-md text-base sm:text-lg">{heroSlides[currentSlide].description}</p>
            <a href="#books" className="mt-7 rounded-full bg-[#ffbd20] px-7 py-3 font-bold text-black transition hover:bg-white">Explore Books</a>
          </div>
          {/* Left/right arrow buttons */}
          <button onClick={previousSlide} className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-2xl hover:bg-[#ffbd20]">‹</button>
          <button onClick={nextSlide} className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-2xl hover:bg-[#ffbd20]">›</button>
          {/* Dot indicators at the bottom */}
          <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
            {heroSlides.map((slide, index) => (
              <button key={index} onClick={() => setCurrentSlide(index)} className={`h-2.5 rounded-full transition-all ${currentSlide === index ? "w-8 bg-[#ffbd20]" : "w-2.5 bg-white"}`} />
            ))}
          </div>
        </div>
      </section>

      {/* ==== CATEGORIES ==== */}
      <section id="categories" className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-3xl font-black">Explore Categories</h2>
          <button onClick={() => setSelectedCategory("All")} className="font-bold hover:underline">View All →</button>
        </div>
        {/* Category grid — clicking goes to that category page */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
          {categories.map((category) => (
            <button key={category} onClick={() => setSelectedCategory(category)} className="rounded-xl border-2 border-black bg-black px-4 py-6 text-center font-bold text-white transition hover:-translate-y-1 hover:bg-white hover:text-black">{category}</button>
          ))}
        </div>
      </section>

      {/* ==== TRENDING BOOKS ==== */}
      <section id="books" className="mx-auto max-w-[1440px] px-4 pb-16 sm:px-6">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-3xl font-black">Trending Books</h2>
          <button onClick={() => setSelectedCategory("All")} className="font-bold hover:underline">View All →</button>
        </div>
        {/* Shows first 5 books */}
        <BookCards displayBooks={books.slice(0, 5)} onBookClick={setSelectedBook} />
      </section>

      {/* ==== SPECIAL OFFER ==== */}
      <section className="mx-auto max-w-[1440px] px-4 pb-16 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          {/* Black box */}
          <div className="flex min-h-64 flex-col justify-center rounded-2xl bg-black p-8 text-white">
            <p className="mb-3 text-sm font-bold tracking-widest text-[#ffbd20]">SPECIAL OFFER</p>
            <h2 className="text-3xl font-black">Get 3 Months Free</h2>
            <p className="mt-3 text-sm text-white/80">Enjoy unlimited reading with our special subscription offer.</p>
            <a href="#pricing" className="mt-6 w-fit rounded-full bg-[#ffbd20] px-6 py-3 font-bold text-black">Get Started</a>
          </div>
          {/* White box */}
          <div className="flex min-h-64 flex-col justify-center rounded-2xl border-2 border-black p-8">
            <p className="mb-3 text-sm font-bold tracking-widest">WELCOME TO BOOKNEST</p>
            <h2 className="text-3xl font-black">A New World of Reading</h2>
            <p className="mt-3 text-sm">Discover stories, explore new ideas and enjoy your favourite books.</p>
            <a href="#books" className="mt-6 w-fit rounded-full bg-black px-6 py-3 font-bold text-white">Explore Now</a>
          </div>
        </div>
      </section>

      {/* ==== TESTIMONIALS ==== */}
      <section className="mx-auto max-w-[1440px] px-4 pb-16 sm:px-6">
        <h2 className="mb-3 text-center text-3xl font-black">Visitors' Opinions</h2>
        <p className="mb-10 text-center text-sm">What our readers say about BookNest</p>
        {/* 3 review cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { name: "Sarah Ahmed", image: "https://i.pravatar.cc/150?img=47", review: "BookNest makes reading my favourite books so easy. I really love the collection!" },
            { name: "Rahim Hasan", image: "https://i.pravatar.cc/150?img=12", review: "I love the book collection and the smooth online reading experience." },
            { name: "Nusrat Jahan", image: "https://i.pravatar.cc/150?img=44", review: "A wonderful platform for people who love reading. Highly recommended!" },
          ].map((person) => (
            <div key={person.name} className="rounded-2xl border-2 border-black bg-white p-7 text-center shadow-md transition duration-300 hover:-translate-y-2">
              {/* Avatar image */}
              <img src={person.image} alt={person.name} className="mx-auto h-20 w-20 rounded-full border-4 border-[#ffbd20] object-cover" />
              {/* 5 stars */}
              <p className="mt-4 text-xl text-amber-500">★★★★★</p>
              <p className="mt-4 text-sm leading-6">"{person.review}"</p>
              <h3 className="mt-5 font-black">{person.name}</h3>
              <p className="mt-1 text-xs text-gray-500">BookNest Reader</p>
            </div>
          ))}
        </div>
      </section>

      {/* ==== MOST VIEWED BOOKS ==== */}
      <section className="mx-auto max-w-[1440px] px-4 pb-16 sm:px-6">
        <h2 className="mb-8 text-3xl font-black">Most Viewed Books</h2>
        {/* Books 6 through 10 */}
        <BookCards displayBooks={books.slice(5, 10)} onBookClick={setSelectedBook} />
      </section>

      {/* ==== FEATURED WRITERS ==== */}
      <section id="writers" className="mx-auto max-w-[1440px] px-4 pb-16 sm:px-6">
        <h2 className="mb-8 text-3xl font-black">Featured Writers</h2>
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-5">
          {featuredWriters.map((writer) => (
            <button key={writer} onClick={() => setSelectedWriter(writer)} className="rounded-xl border-2 border-black bg-black p-6 text-center font-bold text-white transition hover:-translate-y-1 hover:bg-white hover:text-black">{writer}</button>
          ))}
        </div>
      </section>

      {/* ==== PRICING ==== */}
      <section id="pricing" className="mx-auto max-w-[1440px] px-4 pb-20 sm:px-6 lg:px-10">
        <h2 className="mb-3 text-center text-3xl font-black">Choose Your Plan</h2>
        <p className="mb-10 text-center text-sm">Choose the perfect plan and enjoy your reading journey</p>
        {/* 4 plan cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {/* Basic */}
          <div className="flex flex-col rounded-2xl border-2 border-black bg-white p-7 shadow-md transition duration-300 hover:-translate-y-2">
            <h3 className="text-xl font-black">Basic</h3>
            <p className="mt-4 text-4xl font-black">৳99<span className="text-sm font-medium text-gray-500">/month</span></p>
            <p className="mt-3 text-sm text-gray-600">A great start for casual readers.</p>
            <div className="my-6 h-px bg-gray-200"></div>
            <ul className="flex-1 space-y-4 text-sm">
              <li>✓ Limited book collection</li><li>✓ Online reading access</li><li>✓ Basic reading features</li><li>✓ Reading progress tracking</li>
            </ul>
            {/* Click goes to checkout page */}
            <button onClick={() => setSelectedPlan(plans.basic)} className="mt-8 w-full rounded-full bg-black py-3 font-bold text-white transition hover:bg-[#ffbd20] hover:text-black">Choose Plan</button>
          </div>

          {/* Standard (with POPULAR badge) */}
          <div className="relative flex flex-col rounded-2xl border-2 border-black bg-white p-7 shadow-md transition duration-300 hover:-translate-y-2">
            <span className="absolute -top-4 right-5 rounded-full bg-[#ffbd20] px-4 py-2 text-xs font-black text-black">POPULAR</span>
            <h3 className="text-xl font-black">Standard</h3>
            <p className="mt-4 text-4xl font-black">৳249<span className="text-sm font-medium text-gray-500">/3 months</span></p>
            <p className="mt-3 text-sm text-gray-600">More books and more reading freedom.</p>
            <div className="my-6 h-px bg-gray-200"></div>
            <ul className="flex-1 space-y-4 text-sm">
              <li>✓ Unlimited online reading</li><li>✓ Full book collection</li><li>✓ Access to all categories</li><li>✓ Reading progress tracking</li><li>✓ Save favourite books</li>
            </ul>
            <button onClick={() => setSelectedPlan(plans.standard)} className="mt-8 w-full rounded-full bg-black py-3 font-bold text-white transition hover:bg-[#ffbd20] hover:text-black">Choose Plan</button>
          </div>

          {/* Premium (black, BEST VALUE badge) */}
          <div className="relative flex flex-col rounded-2xl border-2 border-black bg-black p-7 text-white shadow-lg transition duration-300 hover:-translate-y-2">
            <span className="absolute -top-4 right-5 rounded-full bg-[#ffbd20] px-4 py-2 text-xs font-black text-black">BEST VALUE</span>
            <h3 className="text-xl font-black">Premium</h3>
            <p className="mt-4 text-4xl font-black text-[#ffbd20]">৳799<span className="text-sm font-medium text-gray-300">/year</span></p>
            <p className="mt-3 text-sm text-gray-300">The ultimate experience for book lovers.</p>
            <div className="my-6 h-px bg-gray-700"></div>
            <ul className="flex-1 space-y-4 text-sm">
              <li>✓ Everything in Standard</li><li>✓ Premium book collection</li><li>✓ Unlimited online reading</li><li>✓ Personalized recommendations</li><li>✓ Save favourite books</li><li>✓ Priority support</li>
            </ul>
            <button onClick={() => setSelectedPlan(plans.premium)} className="mt-8 w-full rounded-full bg-[#ffbd20] py-3 font-bold text-black transition hover:bg-white">Choose Plan</button>
          </div>

          {/* One-Time Access */}
          <div className="flex flex-col rounded-2xl border-2 border-black bg-white p-7 shadow-md transition duration-300 hover:-translate-y-2">
            <h3 className="text-xl font-black">One-Time Access</h3>
            <p className="mt-4 text-4xl font-black">৳199<span className="text-sm font-medium text-gray-500">/one time</span></p>
            <p className="mt-3 text-sm text-gray-600">Pay once and access a selected book.</p>
            <div className="my-6 h-px bg-gray-200"></div>
            <ul className="flex-1 space-y-4 text-sm">
              <li>✓ No monthly subscription</li><li>✓ Access to selected book</li><li>✓ Online reading access</li><li>✓ One-time payment</li>
            </ul>
            <button onClick={() => setSelectedPlan(plans.oneTime)} className="mt-8 w-full rounded-full bg-black py-3 font-bold text-white transition hover:bg-[#ffbd20] hover:text-black">Choose Plan</button>
          </div>
        </div>
      </section>

      {/* ==== FOOTER ==== */}
      <footer className="w-full bg-[#101010] px-6 py-12 text-white">
        <div className="mx-auto grid max-w-[1440px] gap-10 md:grid-cols-4">

          {/* Brand info */}
          <div>
            <div className="flex items-center gap-2">
              <Logo className="h-10 w-10" variant="light" />
              <h2 className="text-2xl font-black">BookNest</h2>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-6 text-white/60">Your digital reading destination. Discover, explore and enjoy unlimited stories with BookNest.</p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="mb-4 font-bold text-[#ffbd20]">Quick Links</h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li><a href="#home" className="hover:text-[#ffbd20]">Home</a></li>
              <li><a href="#books" className="hover:text-[#ffbd20]">Books</a></li>
              <li><a href="#categories" className="hover:text-[#ffbd20]">Categories</a></li>
              <li><a href="#writers" className="hover:text-[#ffbd20]">Writers</a></li>
            </ul>
          </div>

          {/* Support links -> open footer pages */}
          <div>
            <h3 className="mb-4 font-bold text-[#ffbd20]">Support</h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li><button onClick={() => setSelectedPage("Help Center")} className="hover:text-[#ffbd20]">Help Center</button></li>
              <li><button onClick={() => setSelectedPage("Privacy Policy")} className="hover:text-[#ffbd20]">Privacy Policy</button></li>
              <li><button onClick={() => setSelectedPage("Terms & Conditions")} className="hover:text-[#ffbd20]">Terms & Conditions</button></li>
              <li><button onClick={() => setSelectedPage("Contact Us")} className="hover:text-[#ffbd20]">Contact Us</button></li>
            </ul>
          </div>

          {/* Social media */}
          <div>
            <h3 className="mb-4 font-bold text-[#ffbd20]">Follow Us</h3>
            <div className="flex gap-4 text-xl">
              <a href="#facebook" aria-label="Facebook">f</a>
              <a href="#instagram" aria-label="Instagram">◎</a>
              <a href="#youtube" aria-label="YouTube">▶</a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mx-auto mt-10 max-w-[1440px] border-t border-white/20 pt-6 text-center text-xs text-white/50">
          © 2026 BookNest. All rights reserved.
        </div>
      </footer>

      {/* ==== MODALS (shown conditionally) ==== */}
      {/* Login modal — visible when showLogin is true */}
      {showLogin && <AuthModal type="login" onClose={() => setShowLogin(false)} switchType={() => { setShowLogin(false); setShowSignup(true); }} />}
      {/* Signup modal — visible when showSignup is true */}
      {showSignup && <AuthModal type="signup" onClose={() => setShowSignup(false)} switchType={() => { setShowSignup(false); setShowLogin(true); }} />}
    </div>
  );
}

// Export the App component so other files can import it
export default App;