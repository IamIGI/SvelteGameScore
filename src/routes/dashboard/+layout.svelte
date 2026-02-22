<script>
    import { page } from "$app/state";
    let { children } = $props();

    let routes = [
        {path:'/dashboard',name:'Dashboard'},
        {path:'/dashboard/profile',name:'Profile'},
        {path:'/dashboard/articles',name:'Articles'},
        {path:'/dashboard/create',name:'Create'}
    ]
</script>

<div>
    <header class="p-1 border-bottom">
        <div class="container">
          <div>
            <ul class="nav col-12 col-lg-auto me-lg-auto mb-2 justify-content-center mb-md-0 text-dark">
                
                {#each routes as route(route.name) }
                    <li>
                        <a
                            href={route.path}
                            class={`nav-link ${page.url.pathname === route.path ? 'border-bottom':''}`}
                        >
                            {route.name}
                        </a>
                    </li>
                {/each}


            </ul>
          </div>
        </div>
    </header>
    <div class="pt-4">
        {@render children()}
    </div>
</div>