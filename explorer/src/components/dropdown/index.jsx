import PropTypes from "prop-types";
import { useEffect, useRef, useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa6";
import { eventsConstant } from "@/constants";
import styles from "./index.module.css";

const DropDown = ({
	options = [],
	onChange = () => {},
	onEnter = () => {},
	transparentBg = false,
}) => {
	const [open, setOpen] = useState(false);
	const [selected, setSelected] = useState({
		label: "Choose",
		value: null,
	});

	// on outside click to close the dropdown
	const dropdownRef = useRef(null);
	useEffect(() => {
		if (!open) return;

		const handleOutsideClick = (event) => {
			if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
				setOpen(false);
			}
		};

		document.addEventListener(eventsConstant.mouse.click, handleOutsideClick);

		return () =>
			document.removeEventListener(
				eventsConstant.mouse.click,
				handleOutsideClick,
			);
	}, [open]);

	return (
		<div
			ref={dropdownRef}
			className={styles.dropdown}
			tabIndex={0}
			onKeyDown={(e) => {
				if (e.key === eventsConstant.keyboard.enter && selected.value) {
					onEnter(selected.value);
				}
			}}
		>
			<div
				className={`${styles.dropdownHeader} ${transparentBg ? styles.transparentBg : ""}`}
				onClick={() => setOpen((prev) => !prev)}
			>
				{selected.label}

				{open ? <FaChevronUp /> : <FaChevronDown />}
			</div>

			{open && (
				<div className={styles.dropdownList}>
					{options.map((item) => (
						<div
							key={item.value}
							className={styles.dropdownItem}
							onClick={() => {
								setSelected(item);
								onChange(item.value);
								setOpen(false);
							}}
						>
							{item.label}
						</div>
					))}
				</div>
			)}
		</div>
	);
};

DropDown.propTypes = {
	options: PropTypes.arrayOf(
		PropTypes.shape({
			label: PropTypes.string.isRequired,
			value: PropTypes.any.isRequired,
		}),
	),
	onChange: PropTypes.func,
	onEnter: PropTypes.func,
	transparentBg: PropTypes.bool,
};

export default DropDown;
