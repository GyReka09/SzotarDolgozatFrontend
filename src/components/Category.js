import react from "react";
function Category({categories, filter}){
    const handleChange= async(event)=>{
        await filter(event);
    }
    return(
<div>
    <select onChange={handleChange}name="" id="">
        <option value="">Válassz kategóriát!</option>
        <option value="0">Összes</option>
        {categories?.map((category)=>(
            <option value={category.id}>{category.name}</option>
        ))}
    </select>
</div>
    );

}export default Category;