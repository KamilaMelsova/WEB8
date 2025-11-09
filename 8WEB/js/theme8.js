$(function(){
  let slides = $('.hero-slide');
  let index = 0;
  if(slides.length){
    slides.hide().eq(index).show();
    setInterval(() => {
      slides.eq(index).fadeOut(800);
      index = (index + 1) % slides.length;
      slides.eq(index).fadeIn(800);
    }, 5000);
  }

  $('.format-item').on('mouseenter', function(){
    $('.format-item').removeClass('active');
    $(this).addClass('active');

    const imgClass = $(this).data('img');
    $('.format-img').not('.' + imgClass).slideUp(300); 
    $('.' + imgClass).slideDown(300);           
  });

  const programs = [
    { id:1, title:'Beginner Bootcamp', level:'beginner', desc:'Full body program for beginners', price:'$40/mo', image:'images/beginner_bootcamp.jpeg' },
    { id:2, title:'HIIT Express', level:'advanced', desc:'High-intensity interval training', price:'$60/mo', image:'images/hiit_express.jpeg' },
    { id:3, title:'Yoga Flow', level:'intermediate', desc:'Flexibility and balance', price:'$50/mo', image:'images/yoga_flow.jpeg' },
    { id:4, title:'Strength & Conditioning', level:'advanced', desc:'Weight training program', price:'$65/mo', image:'images/Strength_Conditioning.jpeg' },
    { id:5, title:'Cardio Blast', level:'intermediate', desc:'Improves stamina', price:'$50/mo', image:'images/Cardio_Blast.jpeg' },
    { id:6, title:'Swimming', level:'beginner', desc:'Full-body water workout', price:'$55/mo', image:'images/swimming.jpeg' },
    { id:7, title:'Fly Yoga', level:'intermediate', desc:'Aerial yoga for flexibility', price:'$65/mo', image:'images/fly_yoga.jpeg' },
    { id:8, title:'Metcon Boxing', level:'advanced', desc:'Boxing drills with conditioning', price:'$70/mo', image:'images/metconboxing.jpeg' },
    { id:9, title:'Cross Training', level:'advanced', desc:'Mixed discipline training', price:'$75/mo', image:'images/cross_training.jpeg' }
  ];

  const programsPerPage = 3;
  let currentPage = 1;
  let filteredPrograms = [...programs];

  function renderProgramOptions(){
    const select = $('#filterProgram');
    if(!select.length) return;
    select.html('<option value="">All Programs</option>');
    programs.forEach(p => select.append(`<option value="${p.title}">${p.title}</option>`));
  }

  function renderProgramsPaginated(list, page = 1){
    const container = $('#programList');
    if(!container.length) return;

    const totalPages = Math.max(1, Math.ceil(list.length / programsPerPage));
    if(page > totalPages) page = totalPages;
    currentPage = page;

    const start = (page - 1) * programsPerPage;
    const end = start + programsPerPage;
    const pageItems = list.slice(start, end);

    container.fadeOut(200, function(){ 
      container.html('');
      if(pageItems.length === 0){
        container.html('<div class="col-12"><p class="text-muted">No programs found.</p></div>');
      } else {
        pageItems.forEach(p => {
          container.append(`
            <div class="col">
              <div class="card card-program h-100">
                ${p.image ? `<img src="${p.image}" class="card-img-top" alt="${p.title}">` : ''}
                <div class="card-body d-flex flex-column">
                  <h5 class="card-title">${p.title}</h5>
                  <p class="card-text text-muted">${p.desc}</p>
                  <div class="mt-auto d-flex justify-content-between align-items-center">
                    <div class="badge bg-secondary text-capitalize">${p.level}</div>
                    <div><strong>${p.price}</strong></div>
                  </div>
                </div>
              </div>
            </div>
          `);
        });
      }
      container.fadeIn(400); 
    });

    renderPagination(list.length, page);
  }

  function renderPagination(totalItems, activePage){
    const pagination = $('#pagination');
    if(!pagination.length) return;
    const totalPages = Math.max(1, Math.ceil(totalItems / programsPerPage));
    pagination.html('');
    for(let i=1;i<=totalPages;i++){
      pagination.append(`<li class="page-item ${i===activePage?'active':''}"><a class="page-link" href="#" data-page="${i}">${i}</a></li>`);
    }
  }

  $('#pagination').on('click', 'a.page-link', function(e){
    e.preventDefault();
    const page = parseInt($(this).data('page'),10);
    if(!isNaN(page) && page !== currentPage){
      currentPage = page;
      applyProgramFilter();
      $('html, body').animate({scrollTop: $('#programs').offset().top - 20}, 400);
    }
  });

  function applyProgramFilter(){
    const level = $('#filterLevel').val() || '';
    const title = $('#filterProgram').val() || '';

    filteredPrograms = programs.filter(p => (level ? p.level===level : true));
    if(title) filteredPrograms = filteredPrograms.filter(p => p.title===title);

    const totalPages = Math.max(1, Math.ceil(filteredPrograms.length / programsPerPage));
    if(currentPage>totalPages) currentPage=totalPages;

    renderProgramsPaginated(filteredPrograms, currentPage);
  }

  renderProgramOptions();
  applyProgramFilter();

  $('#filterLevel, #filterProgram').on('change', function(){ currentPage=1; applyProgramFilter(); });

  const trainers = [
    { id: 1, name: "Aruzhan K.", specialty: "Personal Trainer , Strength & Fitness", photo: "images/trainer1.jpg", bio: "A professional trainer with over 4 years of experience. She has developed over 200 individual training programs." },
    { id: 2, name: "Daniyar T.", specialty: "HIIT , Fat Burn , Mobility", photo: "images/trainer2.jpg", bio: "Certified instructor in group and functional training. Will help you achieve results effectively." },
    { id: 3, name: "Amir S.", specialty: "Yoga & Flexibility", photo: "images/trainer3.jpg", bio: "Yoga instructor specializing in stretching, breathing techniques, and body restoration." }
  ];

  function renderTrainers(list){
    const container = $('#trainerList');
    container.html('');
    if(!list.length){ container.html('<div class="col-12">No trainers available.</div>'); return; }
    list.forEach(t => {
      container.append(`
        <div class="col-md-4">
          <div class="card trainer-card">
            <img src="${t.photo}" class="card-img-top" alt="${t.name}">
            <div class="card-body">
              <h5 class="card-title">${t.name}</h5>
              <p class="text-muted">${t.specialty}</p>
            </div>
          </div>
        </div>
      `);
    });
  }

  renderTrainers(trainers);
  $('#year').text(new Date().getFullYear());
});
