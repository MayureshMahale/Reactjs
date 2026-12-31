import LeftContent from "./LeftContent"
import RightContent from "./RightContent"

const Page1Content = () => {
  return (
    <div className="py-10 flex items-center gap-10 h-[90vh] bg-amber-400 px-18">
        <LeftContent />
        <RightContent />
    </div>
  )
}

export default Page1Content