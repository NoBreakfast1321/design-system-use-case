module ReactHelper
  def react_component(path, props = {})
    content_tag(
      :div,
      "",
      class: "react-component",
      data: {
        component: path,
        props: props.to_json
      }
    )
  end
end
