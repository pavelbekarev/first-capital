import "../style.scss"
import LendMoney from "@/widgets/LendMoney";
import WorkModel from "@/widgets/WorkModel";

export const DebtSection = () => {
    return (
        <section className="debtSection">
            <LendMoney />
            <WorkModel />
        </section>
    )
}