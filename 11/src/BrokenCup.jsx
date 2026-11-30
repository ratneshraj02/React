import React, { useState } from 'react';

const BrokenCup = () => {
	const [isBroken, setBroken] = useState(false);

	if (isBroken) {
		throw new Error('The cup is broken!!');
	}
	return (
		<div>
			<p>The cup is interact.</p>
			<button onClick={() => setBroken(true)}>Break the Cup</button>
		</div>
	);
};

export default BrokenCup;
