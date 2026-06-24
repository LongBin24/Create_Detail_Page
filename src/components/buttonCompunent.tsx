type Testprops=(
    name:string
)
export default function ButtonComponent({name}:Testprops){
    return(
        <button className="px-8 py-4 bg-gray-400 ">
          {name}
        </button>
    )
}