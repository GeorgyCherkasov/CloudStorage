import styled from "styled-components";
import { EllipsisVertical } from "lucide-react";

export const StyledPseudoButton = styled.div`
    width: 36px;
    height: 36px;
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.18s cubic-bezier(0.4, 0, 0.2, 1);
    backdrop-filter: blur(8px);

    &:hover {
        background: rgba(255, 255, 255, 0.09);
        border-color: rgba(165, 217, 227, 0.3);
        transform: translateY(-1px);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    }

    &:active {
        transform: translateY(0);
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
    }

    &.group-hover\\\/btn {
        background: rgba(165, 217, 227, 0.08);
        border-color: rgba(165, 217, 227, 0.2);
    }
`;

const DropdownTriggerPseudoButton = () => {
    return (
        <StyledPseudoButton className="group/btn ml-auto">
            <EllipsisVertical
                color="#9cd9e5"
                size={20}
                className="transition-all duration-150 group-hover/btn:scale-110"
            />
        </StyledPseudoButton>
    );
};

export default DropdownTriggerPseudoButton;