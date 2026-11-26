<template>
  <main class="welcome">
    <header class="brand">
      <img src="../assets/mtdp-ribbon.svg" alt="" />
      <span>MTDP</span>
    </header>
    <div class="intro">
      <h1>Music. Evidence. Possibility.</h1>
      <p>A knowledge database for personalized music therapy.</p>
      <router-link :to="{ name: 'home' }" class="explore">Explore MTDP</router-link>
    </div>
  </main>
</template>

<style scoped>
.welcome {
  box-sizing: border-box;
  min-height: 100vh;
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  background: #fff;
  color: #1d3144;
  font-family: "Century Gothic", "Avenir Next", Avenir, Futura, sans-serif;
}

.brand {
  margin-inline: clamp(20px, 4vw, 72px);
  padding-block: clamp(22px, 2.25vw, 36px);
  display: flex;
  align-items: center;
  gap: clamp(12px, 1.1vw, 17px);
  border-bottom: 1px solid #e9edf2;
  font-size: clamp(30px, 3.15vw, 48px);
  line-height: 1;
  letter-spacing: .045em;
}

.brand img { width: clamp(36px, 3.45vw, 53px); }

.intro {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: clamp(32px, 5vh, 60px) 20px clamp(64px, 12vh, 128px);
  text-align: center;
}

.intro h1 {
  font-size: clamp(32px, 3.48vw, 54px);
  line-height: 1.15;
  font-weight: 400;
  text-wrap: balance;
}

.intro p {
  margin-top: clamp(16px, 1.5vw, 23px);
  color: #657788;
  font-size: clamp(16px, 1.35vw, 21px);
  line-height: 1.45;
  text-wrap: balance;
}

.explore {
  box-sizing: border-box;
  display: inline-flex;
  justify-content: center;
  align-items: center;
  margin-top: clamp(30px, 2.55vw, 40px);
  width: min(100%, clamp(186px, 15.85vw, 242px));
  min-height: 47px;
  padding: 9px 18px;
  border-radius: 11px;
  background: #11192c;
  color: #fff;
  text-decoration: none;
  font-size: clamp(16px, 1.2vw, 19px);
  line-height: 1.35;
}

.explore:hover { background: #263851; }
.explore:focus-visible { outline: 3px solid #516b88; outline-offset: 4px; }
</style>
