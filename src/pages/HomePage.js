import MovieCard from "../components/MovieCard";

const movies = [

{
id:1,
name:"Avatar",
image:"https://picsum.photos/200/300?1",
description:"Phim khoa học viễn tưởng"
},

{
id:2,
name:"Spider Man",
image:"https://picsum.photos/200/300?2",
description:"Siêu anh hùng Marvel"
},

{
id:3,
name:"Fast & Furious",
image:"https://picsum.photos/200/300?3",
description:"Đua xe hành động"
},

{
    id: 4,
    name: "Interstellar",
    image: "https://picsum.photos/200/300?4",
    description: "Phim khoa học viễn tưởng"
  }
];

function HomePage(){

return(

<div>

<h2>Danh sách phim</h2>
<h2>🎬 Danh sách phim nổi bật</h2>  
{
movies.map(movie=>(
<MovieCard
key={movie.id}
movie={movie}
/>
))
}

</div>

)

}

export default HomePage;