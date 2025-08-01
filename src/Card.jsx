

export default function Card(prop){
    console.log(prop)
  return (
  <div>
    <h1>{prop.title} </h1>
    <p>{prop.content}</p>
  </div>)
}