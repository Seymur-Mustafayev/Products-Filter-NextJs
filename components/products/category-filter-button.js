

export default function CategoryFilterButton({ handleSelect, title, selectedCategory }) {
 
    const isActive = selectedCategory === title.toLowerCase(); 

    return (
        <button
            onClick={() => handleSelect(title)}
            className={`w-full text-left py-2 px-3 rounded-lg transition duration-200 ${
                isActive ? 'bg-cyan-100 text-cyan-700 font-semibold' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
        >
            {title}
        </button>
    );
}