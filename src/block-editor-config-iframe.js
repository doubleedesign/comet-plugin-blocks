/* global wp */

/**
 * Customisations for the block editor iframe
 */
wp.domReady(() => {
	// Add HTML so that the post title inherits Comet page header styling
	wrapPostTitle();
});

function wrapPostTitle() {
	const observer = new MutationObserver(function (mutations, obs) {
		const titleElement = document.querySelector('.editor-visual-editor__post-title-wrapper');

		// Check if already wrapped to avoid double-wrapping
		if (titleElement && !titleElement.closest('.page-header')) {
			const wrapper = document.createElement('section');
			wrapper.classList.add('page-header');
			wrapper.setAttribute('data-size', comet.defaults?.['page-header']?.size || 'contained');
			wrapper.setAttribute('data-color-theme', comet.defaults?.['page-header'].colorTheme || 'primary');
			wrapper.setAttribute('data-background', comet.defaults?.['page-header']?.backgroundColor || 'white');

			const container = document.createElement('div');
			container.classList.add('page-header__container');
			container.setAttribute('data-halign', comet.defaults?.['page-header']?.hAlign || 'start');

			// Insert wrapper before the title element
			titleElement.parentNode.insertBefore(wrapper, titleElement);

			// Move (not clone) the title element into the container
			wrapper.appendChild(container);
			container.appendChild(titleElement);

			obs.disconnect();
		}
	});

	observer.observe(document.documentElement, { childList: true, subtree: true });
}
