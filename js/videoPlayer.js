$(".video-container").each(function () {
  const videoContainer = $(this);
  const video = videoContainer.find("#video")[0]; // jQuery object to DOM element
  const playPauseBtn = videoContainer.find("#playPauseBtn");
  const progress = videoContainer.find("#progress");
  const timeDisplay = videoContainer.find("#timeDisplay");

  playPauseBtn.on("click", function () {
    if (video.paused) {
      video.play();
      playPauseBtn.addClass("pause-btn");
    } else {
      video.pause();
      playPauseBtn.removeClass("pause-btn");
    }
  });

  $(video).on("timeupdate", function () {
    const progressPercentage = (video.currentTime / video.duration) * 100;
    progress.css("width", `${progressPercentage}%`);

    let minutes = Math.floor(video.currentTime / 60);
    let seconds = Math.floor(video.currentTime % 60);
    timeDisplay.text(`${minutes}:${seconds < 10 ? "0" : ""}${seconds}`);
  });
});

// Configuration object for video sources
const videoConfig = [
  "https://www.w3schools.com/html/mov_bbb.mp4",
  "https://www.w3schools.com/html/movie.mp4",
  "https://www.w3schools.com/html/mov_cbb.mp4",
];

let currentVideoIndex = 0; // Track the current video index

$(document).ready(function () {
  // Handle click on the "Next" button
  $("#tst-nextButton").click(function () {
    currentVideoIndex = (currentVideoIndex + 1) % videoConfig.length; // Increment index and loop back
    $("#video").attr("src", videoConfig[currentVideoIndex]); // Update video source
    $("#video")[0].load(); // Reload the video
    $("#video")[0].play(); // Autoplay the video
  });

  // Handle click on the "Previous" button
  $("#tst-prevButton").click(function () {
    currentVideoIndex =
      (currentVideoIndex - 1 + videoConfig.length) % videoConfig.length; // Decrement index and loop back
    $("#video").attr("src", videoConfig[currentVideoIndex]); // Update video source
    $("#video")[0].load(); // Reload the video
    $("#video")[0].play(); // Autoplay the video
  });

  const video = $("#video");
  const muteBtn = $("#muteBtn");

  // Mute/Unmute functionality
  muteBtn.on("click", function () {
    if (video.prop("muted")) {
      video.prop("muted", false);
      muteBtn.removeClass("muted").text("Mute"); // Update button state
    } else {
      video.prop("muted", true);
      muteBtn.addClass("muted").text("Unmute"); // Update button state
    }
  });
});
